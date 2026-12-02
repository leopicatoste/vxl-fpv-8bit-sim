import './style.css';
import * as THREE from 'three';
import { createPixelTextures, PixelTextureSet } from './graphics/PixelTextures';
import { RetroPostPipeline } from './graphics/RetroPostShader';
import { BUILD_STEPS, DroneModel3D } from './drone/DroneBuilder3D';
import { PlaneModel3D } from './drone/PlaneModel3D';
import { AIRCRAFT_CATALOG, AircraftId } from './drone/AircraftCatalog';
import { LIVERY_CATALOG, LiveryId } from './drone/LiveryCatalog';
import { AtmospherePreset, FpvWorld3D } from './world/FpvWorld3D';
import { ApexCircuitWorld3D } from './world/ApexCircuitWorld3D';
import { IFpvWorld, WorldId } from './world/WorldTypes';
import { AeroPhysicsEngine, ControlSticks, FlightMode } from './physics/AeroPhysicsEngine';
import { AssemblyDirector } from './sim/AssemblyDirector';
import { RetroSoundEngine } from './audio/RetroSoundEngine';
import { EngineeringConsole } from './ui/EngineeringConsole';
import { MinimapHud } from './ui/MinimapHud';
import { GamepadManager, TxChannelMap } from './input/GamepadManager';
import { TrickDetector } from './sim/TrickDetector';
import { RaceManager } from './sim/RaceManager';

type AppPhase = 'start' | 'loading' | 'build' | 'config' | 'fly';
type CameraViewMode = 'chase' | 'fpv';
type ControlScheme = 'mouse' | 'keyboard' | 'gamepad';

class FpvSimulatorApp {
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private postPipeline: RetroPostPipeline;

  private lights!: {
    ambient: THREE.AmbientLight;
    hemi: THREE.HemisphereLight;
    sun: THREE.DirectionalLight;
    fill: THREE.DirectionalLight;
  };

  private sound = new RetroSoundEngine();
  private textures: PixelTextureSet;
  private droneModel: DroneModel3D;
  private planeModel: PlaneModel3D;
  private megaparkWorld: FpvWorld3D;
  private apexWorld: ApexCircuitWorld3D | null = null;
  private world: IFpvWorld;
  private physics = new AeroPhysicsEngine();
  private director: AssemblyDirector;
  private engConsole: EngineeringConsole;
  private minimap: MinimapHud;
  private gamepad = new GamepadManager();
  private trickDetector = new TrickDetector();
  private raceManager = new RaceManager();

  // Start on clean Title Screen -> Click "INICIAR" unlocks audio 100% -> Plays synced Assembly Intro -> Flight!
  private phase: AppPhase = 'start';
  // Start in 3rd-person Chase camera & "Fácil" (Angle + coordinated turn) so new users feel in control immediately!
  private camMode: CameraViewMode = 'chase';
  private controlScheme: ControlScheme = 'mouse';
  private atmosphere: AtmospherePreset = 'day';
  private liveryId: LiveryId = 'tamiya_orange';
  private spawnIdx = 0;

  // Camera state
  private isDraggingOrbit = false;
  private userOrbited = false;
  private prevMouse = { x: 0, y: 0 };
  private orbitYaw = 0.65;
  private orbitPitch = 0.44;
  private orbitDist = 1.42;
  private smoothCamPos = new THREE.Vector3(1.5, 1.05, 1.5);
  private smoothCamLook = new THREE.Vector3(0, 0.3, 0);
  private chaseFilteredVel = new THREE.Vector3(0, 0, -1);
  private prevCamPos = new THREE.Vector3(1.5, 1.05, 1.5);
  private currentFov = 58;

  // Flight Controls
  private keysDown = new Set<string>();
  private sticks: ControlSticks = { throttle: 0, yaw: 0, pitch: 0, roll: 0 };
  private holdTimers = { w: 0, pitch: 0, roll: 0, yaw: 0 };
  private mouseNorm = { x: 0, y: 0 };
  private mouseButtons = { left: false, right: false };

  // FX timers
  private gateBannerTimer = 0;
  private impactShakeTimer = 0;
  private impactVignetteAlpha = 0;
  private portalWarpFlashAlpha = 0;
  private portalCooldown = 0;
  private boostFovKick = 0;
  private prevDronePos = new THREE.Vector3(0, 0.56, 0);
  private clock = new THREE.Clock();

  constructor() {
    const canvas = document.getElementById('sim-canvas') as HTMLCanvasElement;
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      powerPreference: 'high-performance',
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(1);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.BasicShadowMap;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x74c6ff);
    this.scene.fog = new THREE.FogExp2(0xd6f1ff, 0.00092);

    this.camera = new THREE.PerspectiveCamera(56, window.innerWidth / window.innerHeight, 0.08, 980);
    this.postPipeline = new RetroPostPipeline();

    this.setupLighting();

    this.textures = createPixelTextures();
    this.megaparkWorld = new FpvWorld3D(this.textures);
    this.world = this.megaparkWorld;
    this.scene.add(this.world.group);
    this.physics.configureWorldEnvironment(this.world.bounds, this.world.thermalZones, true, new THREE.Vector3(0, 1.9, 0));

    this.droneModel = new DroneModel3D(this.textures);
    this.droneModel.root.scale.setScalar(1.42);
    this.droneModel.root.position.set(0, 0.56, 0);
    this.droneModel.setCameraTiltDeg(this.physics.config.camTiltDeg);
    this.scene.add(this.droneModel.root);

    this.planeModel = new PlaneModel3D(this.textures);
    this.planeModel.root.scale.setScalar(AIRCRAFT_CATALOG.plane_jet.visualScale);
    this.planeModel.root.visible = false;
    this.scene.add(this.planeModel.root);

    // Beginner-friendly defaults: Angle mode + gentle auto-coordinated turn + low wind!
    this.physics.flightMode = 'angle';
    this.physics.fpvAngleMix = true;
    this.physics.config.windSpeedMps = 1;
    this.physics.config.damageMode = 'clean';
    this.physics.config.gogglesRfMode = 'clean';

    this.director = new AssemblyDirector(
      this.droneModel,
      this.sound,
      (step) => {
        this.syncBuildUi();
        if (!this.userOrbited && this.phase === 'build') {
          const meta = BUILD_STEPS[step];
          this.orbitYaw = meta.cameraYaw;
          this.orbitPitch = meta.cameraPitch;
          this.orbitDist = meta.cameraDist;
        }
      },
      () => {
        if (this.phase === 'loading') {
          this.sound.playMidAirRepair();
          this.switchPhase('fly');
        }
      }
    );

    this.engConsole = new EngineeringConsole();
    this.minimap = new MinimapHud();
    this.raceManager.setCircuit('grand_tour', this.world.getCircuitGateCount());

    this.initStepListDom();
    this.bindUiEvents();
    this.bindInputEvents();
    this.applyAtmosphere('day');
    this.selectAircraft('quad5_freestyle', false);

    // Open cleanly on Start Screen (no audio before user click!)
    this.switchPhase('start');
    window.addEventListener('resize', () => this.onResize());
    this.animate();
  }

  private setupLighting(): void {
    const ambient = new THREE.AmbientLight(0xffffff, 0.58);
    this.scene.add(ambient);

    const hemi = new THREE.HemisphereLight(0xe2f5ff, 0x5c8f4d, 1.18);
    this.scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfff6e0, 2.35);
    sun.position.set(85, 130, 75);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.near = 5;
    sun.shadow.camera.far = 360;
    const d = 115;
    sun.shadow.camera.left = -d;
    sun.shadow.camera.right = d;
    sun.shadow.camera.top = d;
    sun.shadow.camera.bottom = -d;
    sun.shadow.bias = -0.0005;
    this.scene.add(sun);
    this.scene.add(sun.target);

    const fill = new THREE.DirectionalLight(0x90d5ff, 0.72);
    fill.position.set(-60, 40, -65);
    this.scene.add(fill);

    this.lights = { ambient, hemi, sun, fill };
  }

  private async handleStartClick(): Promise<void> {
    if (this.phase !== 'start') return;
    // Unlock WebAudio BEFORE starting step 0 so every snap, laser & melody is 100% in sync!
    await this.sound.unlockAndReady();
    this.sound.playPowerOnBoot();
    this.switchPhase('loading');
  }

  private getActiveVisualRoot(): THREE.Group {
    return this.physics.getAircraftSpec().kind === 'fixed_wing' ? this.planeModel.root : this.droneModel.root;
  }

  private getActiveFpvAnchor(): THREE.Object3D {
    return this.physics.getAircraftSpec().kind === 'fixed_wing'
      ? this.planeModel.fpvCameraAnchor
      : this.droneModel.fpvCameraAnchor;
  }

  private selectAircraft(id: AircraftId, notify = true): void {
    const spec = this.physics.setAircraft(id);
    const isPlane = spec.kind === 'fixed_wing';
    const inBench = this.phase === 'build' || this.phase === 'loading' || this.phase === 'start';

    this.droneModel.root.visible = !isPlane || inBench;
    this.planeModel.root.visible = isPlane && !inBench;

    if (!isPlane) {
      this.droneModel.applyAircraftStyle(spec);
    } else {
      this.planeModel.root.scale.setScalar(spec.visualScale);
      this.planeModel.setCameraTiltDeg(spec.defaultCamTiltDeg);
    }

    // Update topbar, garage cards, and flight bar buttons
    document.getElementById('brand-badge-txt')!.textContent = spec.badge;
    document.getElementById('brand-title-txt')!.textContent = spec.name.toUpperCase();
    document.getElementById('cfg-aircraft-desc')!.textContent = spec.description;

    (['tinywhoop_65', 'quad5_freestyle', 'plane_jet'] as AircraftId[]).forEach((aid) => {
      document.getElementById(`card-${aid}`)?.classList.toggle('active', aid === id);
    });
    document.getElementById('craft-whoop')!.classList.toggle('active', id === 'tinywhoop_65');
    document.getElementById('craft-5inch')!.classList.toggle('active', id === 'quad5_freestyle');
    document.getElementById('craft-jet')!.classList.toggle('active', id === 'plane_jet');
    document.getElementById('btn-airbrake')!.classList.toggle('hidden', !isPlane);

    // Sync simple sliders
    (document.getElementById('cfg-rates') as HTMLInputElement).value = String(spec.defaultMaxRateDegSec);
    document.getElementById('out-rates')!.textContent = `${spec.defaultMaxRateDegSec} °/s`;
    (document.getElementById('cfg-cam-tilt') as HTMLInputElement).value = String(spec.defaultCamTiltDeg);
    document.getElementById('out-cam-tilt')!.textContent = `${spec.defaultCamTiltDeg}°`;

    if (this.phase === 'fly') {
      this.resetToCurrentSpawn();
      if (notify) {
        this.showSubAlert(
          isPlane
            ? '✈ AVIÓN JET 6S · [W] GAS · [SHIFT] POSTQUEMADOR · [X] FRENO'
            : `${spec.name.toUpperCase()} LISTO · PULSA [W] O [CLICK IZQ] PARA VOLAR`,
          2.6
        );
      }
    }
  }

  private applyLivery(id: LiveryId): void {
    this.liveryId = id;
    const liv = LIVERY_CATALOG[id];
    (document.getElementById('cfg-livery') as HTMLSelectElement).value = id;
    this.planeModel.applyLivery(liv);
    this.droneModel.applyLiveryAccent(liv.accentHex);
  }

  private applyAtmosphere(preset: AtmospherePreset): void {
    this.atmosphere = preset;
    this.world.applyAtmosphere(preset, this.scene, this.lights);
    const isNight = preset === 'night';
    const isSunset = preset === 'sunset';
    const isStorm = preset === 'storm';
    this.postPipeline.setBloomForAtmosphere(isNight, isSunset, isStorm);
    this.droneModel.setNightMode(isNight || isStorm);
    this.planeModel.setNightMode(isNight || isStorm);

    const labels: Record<AtmospherePreset, string> = {
      day: '☀ Día',
      sunset: '🌇 Atardecer',
      night: '🌙 Noche',
      storm: '⛈ Tormenta',
      fog: '🌫 Niebla',
    };
    document.getElementById('btn-atmosphere')!.textContent = labels[preset];
  }

  private cycleAtmosphere(): void {
    const order: AtmospherePreset[] = ['day', 'sunset', 'night', 'storm'];
    const next = order[(order.indexOf(this.atmosphere) + 1) % order.length];
    this.applyAtmosphere(next);
    if (this.phase === 'fly') {
      this.showSubAlert(`CLIMA: ${document.getElementById('btn-atmosphere')!.textContent}`, 1.5);
    }
  }

  private cycleSpawnPreset(): void {
    const presets = this.world.spawnPresets;
    this.spawnIdx = (this.spawnIdx + 1) % presets.length;
    const sp = presets[this.spawnIdx];
    document.getElementById('btn-spawn-cycle')!.textContent = `[P] Lugar: ${sp.name.split(' ')[0]}`;
    this.resetToCurrentSpawn();
    this.showSubAlert(`LUGAR: ${sp.name.toUpperCase()}`, 1.6);
  }

  private switchWorld(targetWorld: WorldId, fromPortalFlyThrough: boolean): void {
    if (this.world.worldId === targetWorld) return;
    this.sound.init();

    // Lazily instantiate the 1,400m Apex Sky-Canyon World on first warp (cached thereafter!)
    if (targetWorld === 'apex_circuit' && !this.apexWorld) {
      this.apexWorld = new ApexCircuitWorld3D(this.textures);
    }
    const nextWorld: IFpvWorld = targetWorld === 'apex_circuit' ? this.apexWorld! : this.megaparkWorld;

    this.scene.remove(this.world.group);
    this.world = nextWorld;
    this.scene.add(this.world.group);

    // Expand camera far clipping plane for the massive 1,400m sky-canyon vista!
    this.camera.far = targetWorld === 'apex_circuit' ? 2350 : 980;
    this.camera.updateProjectionMatrix();

    // Reconfigure physics arena bounds & thermal updraft columns
    const homePos =
      targetWorld === 'apex_circuit' ? new THREE.Vector3(0, 64, 372) : new THREE.Vector3(0, 1.9, 0);
    this.physics.configureWorldEnvironment(
      this.world.bounds,
      this.world.thermalZones,
      targetWorld === 'megapark',
      homePos
    );

    // Re-apply active atmosphere/lighting to the new world
    this.applyAtmosphere(this.atmosphere);

    // Reset race timing & spawn index
    this.spawnIdx = 0;
    this.raceManager.setCircuit(this.world.defaultCircuitId, this.world.getCircuitGateCount());
    this.world.highlightActiveGate(0);
    this.world.clearFlightTrail();
    this.trickDetector.reset();

    // Sync HUD labels & portal button
    const sp = this.world.spawnPresets[0];
    document.getElementById('btn-spawn-cycle')!.textContent = `[P] Lugar: ${sp.name.split(' ')[0]}`;
    document.getElementById('minimap-world-lbl')!.textContent =
      targetWorld === 'apex_circuit' ? 'APEX 1.4KM' : 'MEGAPARK GPS';
    const portalBtn = document.getElementById('btn-portal-warp')!;
    portalBtn.classList.toggle('in-apex', targetWorld === 'apex_circuit');
    portalBtn.textContent = targetWorld === 'apex_circuit' ? '[M] 🌀 Volver Megapark' : '[M] 🌀 Portal Apex';

    // Seamless Portal Exit vs Fresh Spawn
    const isPlane = this.physics.getAircraftSpec().kind === 'fixed_wing';
    if (fromPortalFlyThrough) {
      if (targetWorld === 'apex_circuit') {
        // Emerge airborne right over the Sky-Grid Launch Deck flying straight toward Gate 1!
        const entryPos = new THREE.Vector3(0, 65.5, 368);
        this.physics.reset(entryPos, 0, isPlane);
        this.physics.armed = true;
        this.physics.velocity.set(0, 0.8, isPlane ? -34 : -18);
        this.sticks = { throttle: isPlane ? 0.56 : 0.48, yaw: 0, pitch: 0, roll: 0 };
      } else {
        // Emerge cleanly west of the Megapark East Portal flying West toward the Airfield!
        const exitPos = new THREE.Vector3(186, 12.5, 50);
        this.physics.reset(exitPos, Math.PI * 0.5, isPlane);
        this.physics.armed = true;
        this.physics.velocity.set(isPlane ? -32 : -16, 0.5, 0);
        this.sticks = { throttle: isPlane ? 0.54 : 0.45, yaw: 0, pitch: 0, roll: 0 };
      }
    } else {
      this.resetToCurrentSpawn();
    }

    this.prevDronePos.copy(this.physics.position);
    const activeRoot = this.getActiveVisualRoot();
    activeRoot.position.copy(this.physics.position);
    activeRoot.quaternion.copy(this.physics.quaternion);
    this.chaseFilteredVel.set(0, 0, -1).applyQuaternion(this.physics.quaternion);

    // Visual & Audio Warp Punch!
    this.portalCooldown = 2.6;
    this.portalWarpFlashAlpha = 0.92;
    this.boostFovKick = 14;
    this.impactShakeTimer = 0.24;
    document.getElementById('portal-warp-flash')!.style.opacity = '0.92';
    this.sound.playPortalWarp();

    this.showSubAlert(
      targetWorld === 'apex_circuit'
        ? '🌀 ¡CIRCUITO APEX SKY-CANYON! · 24 GATES · ESQUIVA Y PLANEA'
        : '🌀 REGRESO AL MEGAPARK 8-BIT',
      3.4
    );
  }

  private showSubAlert(text: string, duration = 2.0): void {
    const sub = document.getElementById('osd-subalert')!;
    sub.textContent = text;
    sub.classList.remove('hidden');
    this.gateBannerTimer = duration;
  }

  // ==================== BUILD STEPS & PHASE TRANSITIONS ====================
  private initStepListDom(): void {
    const listEl = document.getElementById('step-list')!;
    listEl.innerHTML = '';
    BUILD_STEPS.forEach((meta, idx) => {
      const li = document.createElement('li');
      li.className = 'step-item';
      li.innerHTML = `<span class="step-index">${idx + 1}</span><span>${meta.shortName}</span>`;
      li.addEventListener('click', () => {
        this.sound.init();
        this.userOrbited = false;
        this.director.fastLoadingMode = false;
        this.director.autoPlay = false;
        this.director.setStep(idx, true);
        this.syncBuildUi();
      });
      listEl.appendChild(li);
    });
  }

  private syncBuildUi(): void {
    const step = this.director.currentStep;
    const meta = BUILD_STEPS[step];
    document.getElementById('build-progress-text')!.textContent = `Paso ${step + 1} / ${BUILD_STEPS.length}`;
    document.getElementById('part-title')!.textContent = meta.name;
    document.getElementById('part-desc')!.textContent = meta.description;
    document.getElementById('spec-mass')!.textContent = `${meta.cumulativeMassGrams} g`;
    document.getElementById('spec-twr')!.textContent = meta.twrLabel;

    document.getElementById('btn-play-build')!.textContent = this.director.autoPlay ? '⏸ Pausar' : '▶ Reproducir';
    document.querySelectorAll<HTMLLIElement>('.step-item').forEach((item, idx) => {
      item.classList.toggle('done', idx < step);
      item.classList.toggle('current', idx === step);
    });
  }

  private updateLoadingOverlay(): void {
    const pct = Math.round(this.director.getOverallProgress() * 100);
    const step = this.director.currentStep;
    const meta = BUILD_STEPS[step];

    let cumulativeParts = 0;
    for (let i = 0; i < step; i++) cumulativeParts += BUILD_STEPS[i].partCount;
    cumulativeParts += Math.round(meta.partCount * this.director.stepProgress);
    const totalParts = BUILD_STEPS.reduce((acc, s) => acc + s.partCount, 0);

    document.getElementById('loading-stage-name')!.textContent = meta.name.toUpperCase();
    document.getElementById('loading-parts-count')!.textContent = `${Math.min(cumulativeParts, totalParts)} / ${totalParts} PIEZAS`;
    document.getElementById('loading-pct')!.textContent = `${pct}%`;
    document.getElementById('loading-bar-fill')!.style.width = `${pct}%`;

    const logIdx = Math.min(meta.cliLogs.length - 1, Math.floor(this.director.stepProgress * meta.cliLogs.length));
    document.getElementById('loading-cli-line')!.textContent = meta.cliLogs[logIdx] || '[SYS] ¡Listo para despegar!';
  }

  private switchPhase(next: AppPhase): void {
    this.phase = next;

    document.getElementById('start-overlay')!.classList.toggle('hidden', next !== 'start');
    document.getElementById('loading-overlay')!.classList.toggle('hidden', next !== 'loading');
    document.getElementById('topbar')!.classList.toggle('hidden', next === 'start' || next === 'loading');

    document.getElementById('tab-build')!.classList.toggle('active', next === 'build');
    document.getElementById('tab-config')!.classList.toggle('active', next === 'config');
    document.getElementById('tab-fly')!.classList.toggle('active', next === 'fly');

    document.getElementById('panel-build')!.classList.toggle('hidden', next !== 'build');
    document.getElementById('build-transport')!.classList.toggle('hidden', next !== 'build');
    document.getElementById('panel-eng-console')!.classList.toggle('hidden', next !== 'build');
    document.getElementById('callout-3d')!.classList.toggle('hidden', next !== 'build');
    document.getElementById('panel-config')!.classList.toggle('hidden', next !== 'config');
    document.getElementById('flight-hud')!.classList.toggle('hidden', next !== 'fly');

    const isPlane = this.physics.getAircraftSpec().kind === 'fixed_wing';

    if (next === 'start') {
      this.physics.armed = false;
      this.sound.silenceMotors(true);
      // Show completed 5" drone hero on launchpad gently orbiting behind the Start button!
      this.droneModel.root.visible = true;
      this.planeModel.root.visible = false;
      this.director.completeAllInstantly(true);
      this.droneModel.root.position.set(0, 0.56, 0);
      this.droneModel.root.quaternion.identity();
      this.camera.near = 0.08;
      this.camera.fov = 52;
      this.camera.updateProjectionMatrix();
    } else if (next === 'loading') {
      this.physics.armed = false;
      this.sound.silenceMotors(true);
      this.droneModel.root.visible = true;
      this.planeModel.root.visible = false;
      this.droneModel.root.position.set(0, 0.56, 0);
      this.droneModel.root.quaternion.identity();
      this.orbitYaw = 0.45;
      this.orbitPitch = 0.42;
      this.orbitDist = 1.26;
      this.userOrbited = false;
      this.camera.near = 0.08;
      this.camera.fov = 54;
      this.camera.updateProjectionMatrix();
      this.director.startFastLoadingSequence();
      this.updateLoadingOverlay();
    } else if (next === 'build') {
      this.physics.armed = false;
      this.sound.silenceMotors(true);
      this.droneModel.root.visible = true;
      this.planeModel.root.visible = false;
      this.director.fastLoadingMode = false;
      this.director.autoPlay = true;
      if (this.director.currentStep === BUILD_STEPS.length - 1 && this.director.stepProgress >= 1) {
        this.director.setStep(0, true);
      }
      this.droneModel.root.position.set(0, 0.56, 0);
      this.droneModel.root.quaternion.identity();
      this.camera.near = 0.08;
      this.camera.fov = 54;
      this.camera.updateProjectionMatrix();
      this.syncBuildUi();
    } else if (next === 'config') {
      this.physics.armed = false;
      this.sound.silenceMotors(true);
      this.director.fastLoadingMode = false;
      this.director.completeAllInstantly(true);
      this.droneModel.root.visible = !isPlane;
      this.planeModel.root.visible = isPlane;
      const benchPos = this.world.spawnPresets[0].position;
      this.getActiveVisualRoot().position.copy(benchPos);
      this.getActiveVisualRoot().quaternion.identity();
      this.orbitYaw = 0.72;
      this.orbitPitch = 0.4;
      this.orbitDist = isPlane ? 2.0 : 1.5;
      this.camera.near = 0.08;
      this.camera.fov = 54;
      this.camera.updateProjectionMatrix();
    } else {
      this.director.fastLoadingMode = false;
      this.director.completeAllInstantly(true);
      this.droneModel.root.visible = !isPlane;
      this.planeModel.root.visible = isPlane;
      this.resetToCurrentSpawn();
      this.camera.near = 0.25;
      this.applyCameraMode(this.camMode);
      this.setFlightMode(this.physics.flightMode);
      this.applyControlScheme(this.controlScheme);
    }
  }

  private resetToCurrentSpawn(): void {
    const presets = this.world.spawnPresets;
    const sp = presets[this.spawnIdx % presets.length] ?? presets[0];
    const isPlane = this.physics.getAircraftSpec().kind === 'fixed_wing';
    this.physics.reset(sp.position, sp.headingYawRad, isPlane && sp.airbornePlane);
    this.world.clearFlightTrail();
    this.world.highlightActiveGate(0);
    this.raceManager.resetLap();
    this.trickDetector.reset();
    this.prevDronePos.copy(this.physics.position);
    this.impactVignetteAlpha = 0;
    document.getElementById('impact-vignette')!.style.opacity = '0';

    const airbrakeBtn = document.getElementById('btn-airbrake')!;
    airbrakeBtn.classList.remove('active');
    airbrakeBtn.textContent = '[X] Aerofreno: OFF';

    if (isPlane && sp.airbornePlane) {
      this.physics.armed = true;
      this.sticks = { throttle: 0.52, yaw: 0, pitch: 0, roll: 0 };
    } else {
      this.physics.armed = false;
      this.sound.silenceMotors(true);
      this.sticks = { throttle: 0, yaw: 0, pitch: 0, roll: 0 };
    }

    const activeRoot = this.getActiveVisualRoot();
    activeRoot.position.copy(this.physics.position);
    activeRoot.quaternion.copy(this.physics.quaternion);
  }

  private applyCameraMode(mode: CameraViewMode): void {
    this.camMode = mode;
    const btn = document.getElementById('btn-cam-mode')!;
    if (mode === 'fpv') {
      btn.textContent = '[C] Cám: FPV Gafas';
      this.currentFov = 102;
    } else {
      btn.textContent = '[C] Cám: 3ª Persona';
      this.currentFov = 70;
    }
    this.camera.fov = this.currentFov;
    this.camera.updateProjectionMatrix();
    document.getElementById('osd-reticle')!.classList.toggle('hidden', mode !== 'fpv');
  }

  private setFlightMode(mode: FlightMode): void {
    this.physics.flightMode = mode;
    // Automatically enable intuitive coordinated steering in Fácil/Medio; pure raw Acro in Acro Pro!
    this.physics.fpvAngleMix = mode !== 'acro';

    document.getElementById('fmode-angle')!.classList.toggle('active', mode === 'angle');
    document.getElementById('fmode-horizon')!.classList.toggle('active', mode === 'horizon');
    document.getElementById('fmode-acro')!.classList.toggle('active', mode === 'acro');

    const label = mode === 'angle' ? 'FÁCIL' : mode === 'horizon' ? 'MEDIO' : 'ACRO PRO';
    document.getElementById('tele-mode-badge')!.textContent = label;
    document.getElementById('subtitle-status')!.textContent =
      mode === 'angle'
        ? 'Modo Fácil · Estabilizado'
        : mode === 'horizon'
          ? 'Modo Medio · Estabilizado + Giros'
          : 'Modo Acro Pro · Control Manual Total';
  }

  private applyControlScheme(scheme: ControlScheme): void {
    this.controlScheme = scheme;
    this.mouseNorm.x = 0;
    this.mouseNorm.y = 0;
    this.mouseButtons.left = false;
    this.mouseButtons.right = false;

    const btn = document.getElementById('btn-ctrl-mode')!;
    const overlay = document.getElementById('mouse-gimbal-overlay')!;
    const capRight = document.getElementById('caption-right')!;
    const helpBox = document.getElementById('key-help-box')!;

    if (scheme === 'gamepad') {
      btn.textContent = '[G] Control: Mando USB';
      btn.classList.add('active');
      overlay.classList.add('hidden');
      capRight.textContent = 'Mando';
      helpBox.innerHTML = `
        <span><b>STICK IZQ (↑/↓)</b> Acelerar / Frenar · <b>(←/→)</b> Girar</span>
        <span><b>R2 / L2</b> Turbo Gas / Freno</span>
        <span><b>STICK DER</b> Inclinar y Ladear</span>
        <span><b>A / B / Y</b> Armar · Reiniciar · Modo</span>
      `;
    } else if (scheme === 'mouse') {
      btn.textContent = '[G] Control: Ratón';
      btn.classList.add('active');
      overlay.classList.toggle('hidden', this.phase !== 'fly');
      capRight.textContent = 'Ratón';
      helpBox.innerHTML = `
        <span><b>W / CLICK IZQ</b> Despegar y Acelerar</span>
        <span><b>RATÓN</b> Dirección y Giro Suave</span>
        <span><b>SHIFT / CLICK DER</b> Turbo 100%</span>
        <span><b>C / R / L</b> Cámara · Reset · Clima</span>
      `;
    } else {
      btn.textContent = '[G] Control: Teclado';
      btn.classList.remove('active');
      overlay.classList.add('hidden');
      capRight.textContent = 'Flechas';
      helpBox.innerHTML = `
        <span><b>W / SHIFT</b> Acelerar · Turbo 100%</span>
        <span><b>FLECHAS</b> Inclinar y Ladear</span>
        <span><b>Q / E</b> Girar Izquierda / Derecha</span>
        <span><b>C / R / L</b> Cámara · Reset · Clima</span>
      `;
    }
  }

  private toggleArm(forceArm?: boolean): void {
    this.sound.init();
    const nextState = forceArm !== undefined ? forceArm : !this.physics.armed;
    const isPlane = this.physics.getAircraftSpec().kind === 'fixed_wing';
    if (nextState && !this.physics.armed) {
      this.physics.armed = true;
      this.sticks.throttle = isPlane ? 0.36 : this.physics.flightMode === 'acro' ? 0.08 : 0.33;
      this.sound.playEscStartupMelody();
    } else if (!nextState && this.physics.armed) {
      this.physics.armed = false;
      this.sticks.throttle = 0;
      this.sound.silenceMotors(true);
    }
  }

  // ==================== UI & INPUT BINDINGS ====================
  private bindUiEvents(): void {
    document.getElementById('btn-start-sim')!.addEventListener('click', () => {
      void this.handleStartClick();
    });

    document.getElementById('btn-skip-loading')!.addEventListener('click', () => {
      this.sound.init();
      this.switchPhase('fly');
    });

    document.getElementById('tab-build')!.addEventListener('click', () => this.switchPhase('build'));
    document.getElementById('tab-config')!.addEventListener('click', () => this.switchPhase('config'));
    document.getElementById('tab-fly')!.addEventListener('click', () => this.switchPhase('fly'));

    document.getElementById('btn-atmosphere')!.addEventListener('click', () => this.cycleAtmosphere());

    const audioBtn = document.getElementById('btn-audio')!;
    audioBtn.addEventListener('click', () => {
      const on = this.sound.toggle();
      audioBtn.textContent = on ? 'Audio: ON' : 'Audio: OFF';
    });

    // Build Transport Controls
    document.getElementById('btn-prev-step')!.addEventListener('click', () => {
      this.sound.init();
      this.userOrbited = false;
      this.director.autoPlay = false;
      this.director.setStep(this.director.currentStep - 1, true);
      this.syncBuildUi();
    });
    document.getElementById('btn-next-step')!.addEventListener('click', () => {
      this.sound.init();
      this.userOrbited = false;
      this.director.autoPlay = false;
      this.director.setStep(this.director.currentStep + 1, true);
      this.syncBuildUi();
    });
    document.getElementById('btn-play-build')!.addEventListener('click', () => {
      this.sound.init();
      this.userOrbited = false;
      if (!this.director.autoPlay && this.director.currentStep === BUILD_STEPS.length - 1 && this.director.stepProgress >= 1) {
        this.director.setStep(0, true);
      }
      this.director.autoPlay = !this.director.autoPlay;
      this.syncBuildUi();
    });
    document.getElementById('btn-replay-step')!.addEventListener('click', () => {
      this.sound.init();
      this.director.autoPlay = false;
      this.director.setStep(this.director.currentStep, true);
      this.syncBuildUi();
    });
    document.getElementById('btn-quick-fly')!.addEventListener('click', () => this.switchPhase('fly'));

    const explodeSlider = document.getElementById('slider-explode') as HTMLInputElement;
    explodeSlider.addEventListener('input', () => {
      this.director.explodeAmount = Number(explodeSlider.value) / 100;
    });

    // Garage 3-Aircraft Cards
    document.getElementById('card-tinywhoop_65')!.addEventListener('click', () => this.selectAircraft('tinywhoop_65'));
    document.getElementById('card-quad5_freestyle')!.addEventListener('click', () => this.selectAircraft('quad5_freestyle'));
    document.getElementById('card-plane_jet')!.addEventListener('click', () => this.selectAircraft('plane_jet'));

    const cfgLivery = document.getElementById('cfg-livery') as HTMLSelectElement;
    cfgLivery.addEventListener('change', () => this.applyLivery(cfgLivery.value as LiveryId));

    const cfgRates = document.getElementById('cfg-rates') as HTMLInputElement;
    cfgRates.addEventListener('input', () => {
      this.physics.config.maxRateDegSec = Number(cfgRates.value);
      document.getElementById('out-rates')!.textContent = `${cfgRates.value} °/s`;
    });

    const cfgTilt = document.getElementById('cfg-cam-tilt') as HTMLInputElement;
    cfgTilt.addEventListener('input', () => {
      const deg = Number(cfgTilt.value);
      this.physics.config.camTiltDeg = deg;
      this.droneModel.setCameraTiltDeg(deg);
      this.planeModel.setCameraTiltDeg(deg);
      document.getElementById('out-cam-tilt')!.textContent = `${deg}°`;
    });

    const cfgWind = document.getElementById('cfg-wind') as HTMLInputElement;
    cfgWind.addEventListener('input', () => {
      const w = Number(cfgWind.value);
      this.physics.config.windSpeedMps = w;
      document.getElementById('out-wind')!.textContent = `${w} m/s`;
    });

    // Gamepad Calibration Controls in Garaje
    const gpMapSel = document.getElementById('gp-map') as HTMLSelectElement | null;
    const gpInvThr = document.getElementById('gp-inv-thr') as HTMLInputElement | null;
    const gpFullThr = document.getElementById('gp-full-thr') as HTMLInputElement | null;
    if (gpMapSel && gpInvThr && gpFullThr) {
      gpMapSel.value = this.gamepad.calibration.map;
      gpInvThr.checked = this.gamepad.calibration.invertThrottle;
      gpFullThr.checked = this.gamepad.calibration.fullRangeThrottle;

      gpMapSel.addEventListener('change', () => {
        this.gamepad.applyPreset(gpMapSel.value as TxChannelMap);
        gpInvThr.checked = this.gamepad.calibration.invertThrottle;
        gpFullThr.checked = this.gamepad.calibration.fullRangeThrottle;
      });
      gpInvThr.addEventListener('change', () => {
        this.gamepad.calibration.invertThrottle = gpInvThr.checked;
        this.gamepad.saveCalibration();
      });
      gpFullThr.addEventListener('change', () => {
        this.gamepad.calibration.fullRangeThrottle = gpFullThr.checked;
        this.gamepad.saveCalibration();
      });
    }

    document.getElementById('btn-launch-from-cfg')!.addEventListener('click', () => this.switchPhase('fly'));

    // Flight Bar Simple Buttons
    document.getElementById('craft-whoop')!.addEventListener('click', () => this.selectAircraft('tinywhoop_65'));
    document.getElementById('craft-5inch')!.addEventListener('click', () => this.selectAircraft('quad5_freestyle'));
    document.getElementById('craft-jet')!.addEventListener('click', () => this.selectAircraft('plane_jet'));

    document.getElementById('fmode-angle')!.addEventListener('click', () => this.setFlightMode('angle'));
    document.getElementById('fmode-horizon')!.addEventListener('click', () => this.setFlightMode('horizon'));
    document.getElementById('fmode-acro')!.addEventListener('click', () => this.setFlightMode('acro'));

    document.getElementById('btn-cam-mode')!.addEventListener('click', () => {
      this.applyCameraMode(this.camMode === 'chase' ? 'fpv' : 'chase');
    });

    document.getElementById('btn-ctrl-mode')!.addEventListener('click', () => {
      const order: ControlScheme[] = ['mouse', 'keyboard', 'gamepad'];
      const next = order[(order.indexOf(this.controlScheme) + 1) % order.length];
      this.applyControlScheme(next);
    });

    document.getElementById('btn-spawn-cycle')!.addEventListener('click', () => this.cycleSpawnPreset());
    document.getElementById('btn-portal-warp')!.addEventListener('click', () => {
      const target: WorldId = this.world.worldId === 'megapark' ? 'apex_circuit' : 'megapark';
      this.switchWorld(target, false);
    });

    document.getElementById('btn-airbrake')!.addEventListener('click', () => this.toggleAirbrake());
    document.getElementById('btn-reset-drone')!.addEventListener('click', () => this.resetToCurrentSpawn());
  }

  private toggleAirbrake(): void {
    if (this.physics.getAircraftSpec().kind !== 'fixed_wing') return;
    this.physics.airbrakeActive = !this.physics.airbrakeActive;
    this.sound.playVtolServo(!this.physics.airbrakeActive);
    const btn = document.getElementById('btn-airbrake')!;
    btn.classList.toggle('active', this.physics.airbrakeActive);
    btn.textContent = this.physics.airbrakeActive ? '[X] Aerofreno: ON' : '[X] Aerofreno: OFF';
  }

  private bindInputEvents(): void {
    const canvas = document.getElementById('sim-canvas')!;

    canvas.addEventListener('contextmenu', (e) => {
      if (this.phase === 'fly' && this.controlScheme === 'mouse') e.preventDefault();
    });

    canvas.addEventListener('pointerdown', (e) => {
      if (this.phase === 'start' || this.phase === 'loading') return;
      this.sound.init();

      if (this.phase === 'fly' && this.controlScheme === 'mouse') {
        if (e.button === 0) {
          this.mouseButtons.left = true;
          if (!this.physics.armed) this.toggleArm(true);
        } else if (e.button === 2) {
          this.mouseButtons.right = true;
          if (!this.physics.armed) this.toggleArm(true);
        }
        return;
      }
      this.isDraggingOrbit = true;
      this.userOrbited = true;
      this.prevMouse = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener('pointermove', (e) => {
      if (this.phase === 'fly' && this.controlScheme === 'mouse') {
        const cx = window.innerWidth * 0.5;
        const cy = window.innerHeight * 0.5;
        const radius = Math.min(window.innerWidth, window.innerHeight) * 0.24;
        const rawX = (e.clientX - cx) / radius;
        const rawY = -(e.clientY - cy) / radius;
        const len = Math.hypot(rawX, rawY);
        const deadzone = 0.06;
        if (len <= deadzone) {
          this.mouseNorm.x = 0;
          this.mouseNorm.y = 0;
        } else {
          const scaledLen = Math.min(1.0, (len - deadzone) / (1.0 - deadzone));
          this.mouseNorm.x = (rawX / len) * scaledLen;
          this.mouseNorm.y = (rawY / len) * scaledLen;
        }
      }

      if (!this.isDraggingOrbit) return;
      const dx = e.clientX - this.prevMouse.x;
      const dy = e.clientY - this.prevMouse.y;
      this.prevMouse = { x: e.clientX, y: e.clientY };
      this.orbitYaw -= dx * 0.007;
      this.orbitPitch = THREE.MathUtils.clamp(this.orbitPitch + dy * 0.006, 0.08, 1.35);
    });

    window.addEventListener('pointerup', (e) => {
      this.isDraggingOrbit = false;
      if (e.button === 0) this.mouseButtons.left = false;
      if (e.button === 2) this.mouseButtons.right = false;
    });

    canvas.addEventListener(
      'wheel',
      (e) => {
        if (this.phase === 'build' || this.phase === 'config') {
          this.userOrbited = true;
          this.orbitDist = THREE.MathUtils.clamp(this.orbitDist + e.deltaY * 0.0012, 0.65, 3.6);
        }
      },
      { passive: true }
    );

    window.addEventListener('keydown', (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        if (this.phase === 'fly' || this.phase === 'loading' || this.phase === 'start') e.preventDefault();
      }
      this.keysDown.add(e.code);

      if (this.phase === 'start') {
        if (e.code === 'Space' || e.code === 'Enter') void this.handleStartClick();
        return;
      }

      if (this.phase === 'loading') {
        if (e.code === 'Space' || e.code === 'Enter' || e.code === 'Escape') this.switchPhase('fly');
        return;
      }

      if (e.code === 'KeyL' && !e.repeat) {
        this.cycleAtmosphere();
        return;
      }

      if (this.phase !== 'fly') return;

      if (e.code === 'Space' && !e.repeat) this.toggleArm();
      else if (e.code === 'KeyW' && !this.physics.armed) this.toggleArm(true);
      else if (e.code === 'Digit1') this.setFlightMode('angle');
      else if (e.code === 'Digit2') this.setFlightMode('horizon');
      else if (e.code === 'Digit3') this.setFlightMode('acro');
      else if (e.code === 'KeyC' && !e.repeat) this.applyCameraMode(this.camMode === 'chase' ? 'fpv' : 'chase');
      else if (e.code === 'KeyG' && !e.repeat) {
        const order: ControlScheme[] = ['mouse', 'keyboard', 'gamepad'];
        this.applyControlScheme(order[(order.indexOf(this.controlScheme) + 1) % order.length]);
      } else if (e.code === 'KeyP' && !e.repeat) this.cycleSpawnPreset();
      else if (e.code === 'KeyM' && !e.repeat) {
        const target: WorldId = this.world.worldId === 'megapark' ? 'apex_circuit' : 'megapark';
        this.switchWorld(target, false);
      } else if (e.code === 'KeyX' && !e.repeat) this.toggleAirbrake();
      else if (e.code === 'KeyR' && !e.repeat) this.resetToCurrentSpawn();
    });

    window.addEventListener('keyup', (e) => {
      this.keysDown.delete(e.code);
    });
  }

  private gamepadBrakeEngaged = false;

  private updateFlightInputs(dt: number): void {
    const gp = this.gamepad.poll();

    const gpStatus = document.getElementById('gp-status');
    if (gpStatus) {
      if (gp.connected) {
        gpStatus.textContent = `✓ Conectado: ${gp.name}`;
        gpStatus.classList.add('connected');
      } else {
        gpStatus.textContent = 'Conecta un mando Xbox/PS5 o emisora FPV USB y mueve un stick';
        gpStatus.classList.remove('connected');
      }
    }

    // Sync Garaje calibration selects & live 4-channel preview bars
    const gpMapSel = document.getElementById('gp-map') as HTMLSelectElement | null;
    const gpInvThr = document.getElementById('gp-inv-thr') as HTMLInputElement | null;
    const gpFullThr = document.getElementById('gp-full-thr') as HTMLInputElement | null;
    if (gpMapSel && document.activeElement !== gpMapSel) {
      gpMapSel.value = this.gamepad.calibration.map;
    }
    if (gpInvThr) gpInvThr.checked = this.gamepad.calibration.invertThrottle;
    if (gpFullThr) gpFullThr.checked = this.gamepad.calibration.fullRangeThrottle;

    const bThr = document.getElementById('gp-bar-thr');
    const bYaw = document.getElementById('gp-bar-yaw');
    const bPit = document.getElementById('gp-bar-pitch');
    const bRol = document.getElementById('gp-bar-roll');
    if (bThr && bYaw && bPit && bRol) {
      bThr.style.width = `${Math.round((gp.connected ? gp.sticks.throttle : 0) * 100)}%`;
      bYaw.style.width = `${Math.round(((gp.connected ? gp.sticks.yaw : 0) * 0.5 + 0.5) * 100)}%`;
      bPit.style.width = `${Math.round(((gp.connected ? gp.sticks.pitch : 0) * 0.5 + 0.5) * 100)}%`;
      bRol.style.width = `${Math.round(((gp.connected ? gp.sticks.roll : 0) * 0.5 + 0.5) * 100)}%`;
    }

    if (gp.connected && this.phase === 'fly') {
      if (gp.hasActiveInput && this.controlScheme !== 'gamepad') {
        this.applyControlScheme('gamepad');
        this.showSubAlert(`MANDO DETECTADO: ${gp.name}`, 2.0);
      }

      // Auto-arm immediately when pushing throttle UP or squeezing R2/RT (just like [W] or Left Click!)
      if (!this.physics.armed && gp.throttleIntent > 0.22) {
        this.toggleArm(true);
      }

      if (gp.armTogglePressed) this.toggleArm();
      if (gp.resetPressed) this.resetToCurrentSpawn();
      if (gp.modeCyclePressed) {
        const modes: FlightMode[] = ['angle', 'horizon', 'acro'];
        this.setFlightMode(modes[(modes.indexOf(this.physics.flightMode) + 1) % modes.length]);
      }
    }

    if (this.controlScheme === 'gamepad' && gp.connected) {
      this.sticks.throttle = this.physics.armed ? gp.sticks.throttle : 0;
      this.sticks.yaw = gp.sticks.yaw;
      this.sticks.pitch = gp.sticks.pitch;
      this.sticks.roll = gp.sticks.roll;

      // On Fixed-Wing Jet, pulling Left Stick DOWN or squeezing L2/LT engages airbrake cleanly while held!
      if (this.physics.getAircraftSpec().kind === 'fixed_wing') {
        if (gp.brakeActive && !this.gamepadBrakeEngaged) {
          this.gamepadBrakeEngaged = true;
          this.physics.airbrakeActive = true;
          const btn = document.getElementById('btn-airbrake');
          if (btn) {
            btn.classList.add('active');
            btn.textContent = '[X] Aerofreno: ON';
          }
        } else if (!gp.brakeActive && this.gamepadBrakeEngaged) {
          this.gamepadBrakeEngaged = false;
          this.physics.airbrakeActive = false;
          const btn = document.getElementById('btn-airbrake');
          if (btn) {
            btn.classList.remove('active');
            btn.textContent = '[X] Aerofreno: OFF';
          }
        }
      }

      document.getElementById('mouse-gimbal-overlay')!.classList.add('hidden');
    } else {
      this.gamepadBrakeEngaged = false;
      this.updateKeyboardAndMouseSticks(dt);
    }

    const leftDot = document.getElementById('stick-left')!;
    const thrBar = document.getElementById('stick-thr-bar');
    const rightDot = document.getElementById('stick-right')!;
    leftDot.style.left = `${50 + this.sticks.yaw * 40}%`;
    leftDot.style.top = `${90 - this.sticks.throttle * 80}%`;
    if (thrBar) thrBar.style.height = `${Math.round(this.sticks.throttle * 100)}%`;
    rightDot.style.left = `${50 + this.sticks.roll * 40}%`;
    rightDot.style.top = `${50 - this.sticks.pitch * 40}%`;
  }

  private updateKeyboardAndMouseSticks(dt: number): void {
    const useMouse = this.controlScheme === 'mouse';
    const isPlane = this.physics.getAircraftSpec().kind === 'fixed_wing';
    const w = this.keysDown.has('KeyW') || (useMouse && this.mouseButtons.left);
    const sBrake = this.keysDown.has('KeyS');
    const shift =
      this.keysDown.has('ShiftLeft') ||
      this.keysDown.has('ShiftRight') ||
      (useMouse && this.mouseButtons.right);

    const pitchForward = this.keysDown.has('ArrowUp');
    const pitchBack = this.keysDown.has('ArrowDown');
    const arrowLeft = this.keysDown.has('ArrowLeft');
    const arrowRight = this.keysDown.has('ArrowRight');
    const yawLeftKey = this.keysDown.has('KeyQ');
    const yawRightKey = this.keysDown.has('KeyE');

    if (this.physics.armed) {
      if (isPlane) {
        let targetThr = this.physics.position.y > 1.8 ? 0.44 : 0.18;
        if (shift) targetThr = 1.0;
        else if (w) targetThr = 0.78;
        else if (sBrake) targetThr = 0.05;
        this.sticks.throttle = THREE.MathUtils.lerp(this.sticks.throttle, targetThr, Math.min(1, (shift ? 10 : 4.2) * dt));
      } else {
        const neutralThr =
          this.physics.flightMode === 'acro' ? 0.06 : this.physics.config.cells === 6 ? 0.33 : 0.42;
        let targetThr = neutralThr;
        if (w || shift) {
          this.holdTimers.w = Math.min(1.2, this.holdTimers.w + dt);
          if (shift) targetThr = 1.0;
          else if (this.holdTimers.w < 0.24) targetThr = 0.36 + (this.holdTimers.w / 0.24) * 0.14;
          else targetThr = THREE.MathUtils.lerp(0.5, 0.88, THREE.MathUtils.smoothstep(this.holdTimers.w, 0.24, 0.8));
        } else if (sBrake && this.physics.flightMode !== 'acro') {
          targetThr = 0.14; // Gentle controlled descent with [S] in Fácil/Medio!
        } else {
          this.holdTimers.w = 0;
        }
        const rate = w || shift ? (shift ? 16 : 7.5) : 6.2;
        this.sticks.throttle = THREE.MathUtils.lerp(this.sticks.throttle, targetThr, Math.min(1, rate * dt));
      }
    } else {
      this.sticks.throttle = 0;
      this.holdTimers.w = 0;
    }

    const computeAxis = (current: number, dir: number, key: 'pitch' | 'roll' | 'yaw'): number => {
      if (dir === 0) {
        this.holdTimers[key] = 0;
        const next = THREE.MathUtils.lerp(current, 0, Math.min(1, 26 * dt));
        return Math.abs(next) < 0.01 ? 0 : next;
      }
      if (Math.sign(current) !== 0 && Math.sign(current) !== dir) this.holdTimers[key] = 0;
      this.holdTimers[key] = Math.min(0.85, this.holdTimers[key] + dt);
      const tHold = this.holdTimers[key];
      const mag = tHold < 0.14 ? 0.32 + (tHold / 0.14) * 0.32 : THREE.MathUtils.lerp(0.64, 1.0, THREE.MathUtils.smoothstep(tHold, 0.14, 0.34));
      return THREE.MathUtils.lerp(current, dir * mag, Math.min(1, 22 * dt));
    };

    const dirPitch = (pitchForward ? 1 : 0) - (pitchBack ? 1 : 0);

    if (useMouse) {
      this.sticks.pitch = dirPitch === 0
        ? THREE.MathUtils.lerp(this.sticks.pitch, this.mouseNorm.y, Math.min(1, 28 * dt))
        : computeAxis(this.sticks.pitch, dirPitch, 'pitch');
      this.sticks.roll = THREE.MathUtils.lerp(this.sticks.roll, this.mouseNorm.x, Math.min(1, 28 * dt));
      const dirYaw = (yawRightKey || arrowRight ? 1 : 0) - (yawLeftKey || arrowLeft ? 1 : 0);
      this.sticks.yaw = computeAxis(this.sticks.yaw, dirYaw, 'yaw');
    } else {
      const dirRoll = (arrowRight ? 1 : 0) - (arrowLeft ? 1 : 0);
      const dirYaw = (yawRightKey ? 1 : 0) - (yawLeftKey ? 1 : 0);
      this.sticks.pitch = computeAxis(this.sticks.pitch, dirPitch, 'pitch');
      this.sticks.roll = computeAxis(this.sticks.roll, dirRoll, 'roll');
      this.sticks.yaw = computeAxis(this.sticks.yaw, dirYaw, 'yaw');
    }

    const overlay = document.getElementById('mouse-gimbal-overlay')!;
    overlay.classList.toggle('hidden', !useMouse);
    if (useMouse) {
      const cx = window.innerWidth * 0.5;
      const cy = window.innerHeight * 0.5;
      const visRadius = Math.min(window.innerWidth, window.innerHeight) * 0.2;
      const px = cx + this.sticks.roll * visRadius;
      const py = cy - this.sticks.pitch * visRadius;
      document.getElementById('mg-ring')!.setAttribute('r', visRadius.toFixed(0));
      const tether = document.getElementById('mg-tether')!;
      tether.setAttribute('x1', cx.toFixed(0));
      tether.setAttribute('y1', cy.toFixed(0));
      tether.setAttribute('x2', px.toFixed(0));
      tether.setAttribute('y2', py.toFixed(0));
      const pip = document.getElementById('mg-pip')!;
      pip.setAttribute('x', (px - 5).toFixed(0));
      pip.setAttribute('y', (py - 5).toFixed(0));
    }
  }

  private getCurrentZone(pos: THREE.Vector3): string {
    return this.world.getZoneName(pos);
  }

  private updateCamera(dt: number, elapsedSec: number): void {
    this.prevCamPos.copy(this.camera.position);
    const activeRoot = this.getActiveVisualRoot();
    const craftPos = activeRoot.position;

    if (this.phase === 'start') {
      const yaw = elapsedSec * 0.35;
      this.camera.position.set(Math.sin(yaw) * 1.45, 1.15 + Math.sin(elapsedSec * 0.6) * 0.1, Math.cos(yaw) * 1.45);
      this.camera.up.set(0, 1, 0);
      this.camera.lookAt(0, 0.68, 0);
      return;
    }

    if (this.phase === 'loading') {
      const p = this.director.getOverallProgress();
      this.orbitYaw += dt * 1.32;
      const pitch = 0.34 + Math.sin(elapsedSec * 2.0) * 0.12;
      const dist = THREE.MathUtils.lerp(1.42, 1.1, p) + Math.cos(elapsedSec * 2.4) * 0.06;
      const desiredPos = new THREE.Vector3(
        craftPos.x + Math.sin(this.orbitYaw) * Math.cos(pitch) * dist,
        craftPos.y + Math.sin(pitch) * dist + 0.06,
        craftPos.z + Math.cos(this.orbitYaw) * Math.cos(pitch) * dist
      );
      this.smoothCamPos.lerp(desiredPos, Math.min(1, 8 * dt));
      this.smoothCamLook.lerp(craftPos.clone().add(new THREE.Vector3(0, 0.07, 0)), Math.min(1, 9 * dt));
      this.camera.position.copy(this.smoothCamPos);
      this.camera.up.set(0, 1, 0);
      this.camera.lookAt(this.smoothCamLook);
      return;
    }

    if (this.phase === 'build' || this.phase === 'config') {
      const meta = BUILD_STEPS[this.director.currentStep];
      const autoSpin = !this.userOrbited ? Math.sin(elapsedSec * 0.9) * 0.45 : 0;
      const yaw = this.orbitYaw + autoSpin;
      const desiredPos = new THREE.Vector3(
        craftPos.x + Math.sin(yaw) * Math.cos(this.orbitPitch) * this.orbitDist,
        craftPos.y + Math.sin(this.orbitPitch) * this.orbitDist + 0.08,
        craftPos.z + Math.cos(yaw) * Math.cos(this.orbitPitch) * this.orbitDist
      );
      const desiredLook = craftPos.clone().add(this.phase === 'build' ? meta.cameraLookAt : new THREE.Vector3(0, 0.09, 0));
      this.smoothCamPos.lerp(desiredPos, Math.min(1, 5.5 * dt));
      this.smoothCamLook.lerp(desiredLook, Math.min(1, 6.8 * dt));
      this.camera.position.copy(this.smoothCamPos);
      this.camera.up.set(0, 1, 0);
      this.camera.lookAt(this.smoothCamLook);

      if (this.phase === 'build') {
        const calloutEl = document.getElementById('callout-3d')!;
        const anchorWorld = meta.calloutAnchor.clone().applyMatrix4(this.droneModel.root.matrixWorld);
        const projected = anchorWorld.project(this.camera);
        const sx = (projected.x * 0.5 + 0.5) * window.innerWidth;
        const sy = (-projected.y * 0.5 + 0.5) * window.innerHeight;
        const maxLeft = Math.max(330, window.innerWidth - 330 - (calloutEl.offsetWidth || 240));
        calloutEl.style.left = `${THREE.MathUtils.clamp(sx + 14, 330, maxLeft).toFixed(0)}px`;
        calloutEl.style.top = `${THREE.MathUtils.clamp(sy - 36, 86, window.innerHeight - 130).toFixed(0)}px`;
        document.getElementById('callout-title')!.textContent = meta.calloutTitle;
        document.getElementById('callout-spec')!.textContent = meta.calloutSpec;
      }
      return;
    }

    const t = this.physics.telemetry;
    const isPlane = t.vehicleKind === 'fixed_wing';
    const speedRatio = THREE.MathUtils.clamp(t.airspeedKmh / (isPlane ? 240 : 150), 0, 1);
    if (this.boostFovKick > 0) this.boostFovKick = Math.max(0, this.boostFovKick - dt * 18);

    if (this.camMode === 'fpv') {
      const targetFov = (isPlane ? 96 : 102) + speedRatio * 14 + t.afterburnerLevel * 6 + this.boostFovKick;
      this.currentFov = THREE.MathUtils.lerp(this.currentFov, targetFov, Math.min(1, 8.5 * dt));
      this.camera.fov = this.currentFov;
      this.camera.updateProjectionMatrix();

      activeRoot.updateMatrixWorld(true);
      const worldPos = new THREE.Vector3();
      const worldQuat = new THREE.Quaternion();
      this.getActiveFpvAnchor().getWorldPosition(worldPos);
      this.getActiveFpvAnchor().getWorldQuaternion(worldQuat);

      const shake = (this.impactShakeTimer > 0 ? this.impactShakeTimer * 0.12 : 0) + t.destabLevel * 0.018;
      if (shake > 0.0005) {
        worldQuat.multiply(
          new THREE.Quaternion().setFromEuler(
            new THREE.Euler((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake)
          )
        );
      }

      this.camera.position.copy(worldPos);
      this.camera.quaternion.copy(worldQuat);
    } else {
      // Smooth 3rd-Person Chase Camera
      const targetFov = 70 + speedRatio * 14 + t.afterburnerLevel * 6 + this.boostFovKick;
      this.currentFov = THREE.MathUtils.lerp(this.currentFov, targetFov, Math.min(1, 7 * dt));
      this.camera.fov = this.currentFov;
      this.camera.updateProjectionMatrix();

      const forwardFlat = new THREE.Vector3(0, 0, -1).applyQuaternion(this.physics.quaternion);
      forwardFlat.y = THREE.MathUtils.clamp(forwardFlat.y * 0.35, -0.35, 0.35);
      if (forwardFlat.lengthSq() < 0.01) forwardFlat.set(0, 0, -1);
      forwardFlat.normalize();

      const velDir = this.physics.velocity.clone();
      if (velDir.length() > 2.5) {
        velDir.normalize();
        forwardFlat.lerp(velDir, 0.45).normalize();
      }
      this.chaseFilteredVel.lerp(forwardFlat, Math.min(1, 7.5 * dt)).normalize();

      const chaseDist = (isPlane ? 3.2 : 1.9) + speedRatio * 1.25;
      const desiredCam = craftPos
        .clone()
        .addScaledVector(this.chaseFilteredVel, -chaseDist)
        .add(new THREE.Vector3(0, isPlane ? 1.05 : 0.72, 0));
      desiredCam.y = Math.max(0.32, desiredCam.y);

      this.camera.position.lerp(desiredCam, Math.min(1, 14 * dt));
      this.camera.up.set(0, 1, 0);
      this.camera.lookAt(craftPos.clone().addScaledVector(this.chaseFilteredVel, 2.2).add(new THREE.Vector3(0, 0.14, 0)));
    }
  }

  private updateFlightHud(dt: number, elapsedSec: number): void {
    const t = this.physics.telemetry;
    const isPlane = t.vehicleKind === 'fixed_wing';

    document.getElementById('tele-speed')!.textContent = `${Math.round(t.airspeedKmh)} km/h`;
    document.getElementById('tele-alt')!.textContent = `${t.altitudeM.toFixed(1)} m`;
    document.getElementById('tele-volts')!.textContent = `${t.packVoltage.toFixed(1)} V`;
    document.getElementById('tele-zone')!.textContent = this.getCurrentZone(this.physics.position);

    document.getElementById('tele-gates')!.textContent = `${this.raceManager.gatesPassedInLap} / ${this.raceManager.totalGates}`;
    document.getElementById('tele-timer')!.textContent = `${this.raceManager.lapTimeSec.toFixed(1)} s`;
    document.getElementById('tele-pb')!.textContent =
      this.raceManager.bestLapSec !== null ? `${this.raceManager.bestLapSec.toFixed(1)} s` : '--.- s';
    document.getElementById('tele-score')!.textContent = `${this.trickDetector.totalScore} pts`;

    if (this.impactVignetteAlpha > 0) {
      this.impactVignetteAlpha = Math.max(0, this.impactVignetteAlpha - dt * 2.8);
      document.getElementById('impact-vignette')!.style.opacity = this.impactVignetteAlpha.toFixed(2);
    }

    if (this.portalWarpFlashAlpha > 0) {
      this.portalWarpFlashAlpha = Math.max(0, this.portalWarpFlashAlpha - dt * 1.65);
      document.getElementById('portal-warp-flash')!.style.opacity = this.portalWarpFlashAlpha.toFixed(2);
    }

    if (this.camMode === 'fpv') {
      const euler = new THREE.Euler().setFromQuaternion(this.physics.quaternion, 'YXZ');
      const rollDeg = THREE.MathUtils.radToDeg(euler.z);
      const pitchDeg = THREE.MathUtils.radToDeg(euler.x);
      const pitchPx = THREE.MathUtils.clamp(pitchDeg * 1.85, -72, 72);
      document.getElementById('osd-horizon')!.style.transform = `translateY(${pitchPx.toFixed(1)}px) rotate(${rollDeg.toFixed(1)}deg)`;
      document.getElementById('osd-thr-pct')!.textContent = `GAS ${t.throttlePct}%`;
      document.getElementById('osd-pitch-deg')!.textContent = `${(-pitchDeg).toFixed(0)}°`;
    }

    this.updateNextGateChevron();
    this.updatePortalWaypoint();

    const trickBox = document.getElementById('osd-trick-box')!;
    if (this.trickDetector.comboTimer > 0) {
      trickBox.classList.remove('hidden');
      document.getElementById('osd-trick-bar')!.style.width = `${Math.min(100, (this.trickDetector.comboTimer / 4.2) * 100).toFixed(0)}%`;
      document.getElementById('osd-total-score')!.textContent = `SCORE: ${this.trickDetector.totalScore}`;
    } else {
      trickBox.classList.add('hidden');
    }

    const alertEl = document.getElementById('osd-alert')!;
    if (!this.physics.armed) {
      alertEl.className = 'osd-alert';
      alertEl.textContent = isPlane
        ? '✈ AVIÓN LISTO — PULSA [W] O [CLICK IZQ] PARA DESPEGAR'
        : 'LISTO — PULSA [W] O [CLICK IZQ] PARA DESPEGAR';
    } else if (t.inThermalStrength > 0.22) {
      alertEl.className = 'osd-alert thermal';
      alertEl.textContent = `☀ CORRIENTE TÉRMICA +${Math.round(t.inThermalStrength * 100)}% · ¡PLANEA!`;
    } else if (t.stallIntensity > 0.35) {
      alertEl.className = 'osd-alert danger';
      alertEl.textContent = 'BAJA EL MORRO Y DA GAS PARA GANAR VELOCIDAD';
    } else {
      alertEl.className = 'osd-alert armed';
      alertEl.textContent = `${this.physics.getAircraftSpec().shortName.toUpperCase()} · ${t.airspeedKmh.toFixed(0)} KM/H`;
    }

    this.minimap.update(
      this.world.worldId,
      this.physics.position,
      this.physics.quaternion,
      this.world.getCircuitGates(),
      this.world.activeGateIndex,
      this.world.getTrainPosition(),
      this.world.portals,
      this.world.thermalZones,
      isPlane,
      elapsedSec
    );

    if (this.impactShakeTimer > 0) this.impactShakeTimer = Math.max(0, this.impactShakeTimer - dt);
    if (this.gateBannerTimer > 0) {
      this.gateBannerTimer -= dt;
      if (this.gateBannerTimer <= 0) document.getElementById('osd-subalert')!.classList.add('hidden');
    }
  }

  private updatePortalWaypoint(): void {
    const el = document.getElementById('osd-portal-arrow')!;
    const portal = this.world.portals[0];
    if (!portal) {
      el.classList.add('hidden');
      return;
    }
    const distM = this.physics.position.distanceTo(portal.position);
    // In Megapark always show the East Portal beacon so the player spots it immediately;
    // in Apex Circuit only show the Return Portal beacon when near Start Citadel (< 220m) so racing stays uncluttered!
    if (this.world.worldId === 'apex_circuit' && distM > 220) {
      el.classList.add('hidden');
      return;
    }

    const proj = portal.position.clone().add(new THREE.Vector3(0, 12, 0)).project(this.camera);
    const behind = proj.z > 1.0;
    let sx = (proj.x * 0.5 + 0.5) * window.innerWidth;
    let sy = (-proj.y * 0.5 + 0.5) * window.innerHeight;
    if (behind) {
      sx = window.innerWidth - sx;
      sy = window.innerHeight - 110;
    }
    const clampedX = THREE.MathUtils.clamp(sx, 336, Math.max(346, window.innerWidth - 336));
    const clampedY = THREE.MathUtils.clamp(sy, 118, Math.max(128, window.innerHeight - 156));
    el.classList.remove('hidden');
    el.style.left = `${clampedX.toFixed(0)}px`;
    el.style.top = `${clampedY.toFixed(0)}px`;
    document.getElementById('osd-portal-dist')!.textContent =
      this.world.worldId === 'megapark'
        ? `🌀 PORTAL APEX · ${Math.round(distM)}m`
        : `🌀 VOLVER MEGAPARK · ${Math.round(distM)}m`;
  }

  private updateNextGateChevron(): void {
    const arrowEl = document.getElementById('osd-gate-arrow')!;
    const gate = this.world.getActiveGate();
    if (!gate) {
      arrowEl.classList.add('hidden');
      return;
    }

    const distM = this.physics.position.distanceTo(gate.position);
    const proj = gate.position.clone().project(this.camera);
    const behind = proj.z > 1.0;

    let sx = (proj.x * 0.5 + 0.5) * window.innerWidth;
    let sy = (-proj.y * 0.5 + 0.5) * window.innerHeight;
    if (behind) {
      sx = window.innerWidth - sx;
      sy = window.innerHeight - 90;
    }

    const clampedX = THREE.MathUtils.clamp(sx, 320, Math.max(330, window.innerWidth - 320));
    const clampedY = THREE.MathUtils.clamp(sy, 96, Math.max(106, window.innerHeight - 148));
    const offscreen = behind || Math.abs(sx - clampedX) > 2 || Math.abs(sy - clampedY) > 2;

    const chev = document.getElementById('osd-gate-chevron')!;
    chev.style.transform = offscreen
      ? `rotate(${(Math.atan2(sy - window.innerHeight * 0.5, sx - window.innerWidth * 0.5) + Math.PI * 0.5).toFixed(2)}rad)`
      : 'rotate(180deg)';

    arrowEl.classList.remove('hidden');
    arrowEl.style.left = `${clampedX.toFixed(0)}px`;
    arrowEl.style.top = `${clampedY.toFixed(0)}px`;
    document.getElementById('osd-gate-dist')!.textContent = `GATE ${this.world.activeGateIndex + 1} · ${Math.round(distM)}m`;
  }

  private onResize(): void {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.postPipeline.resize(window.innerWidth, window.innerHeight);
  }

  private animate = (): void => {
    requestAnimationFrame(this.animate);

    const dt = Math.min(this.clock.getDelta(), 0.05);
    const elapsed = this.clock.elapsedTime;
    const isPlane = this.physics.getAircraftSpec().kind === 'fixed_wing';

    if (this.phase === 'start') {
      this.world.updateWorld(
        this.droneModel.root.position,
        new THREE.Vector3(),
        0,
        new THREE.Vector3(1, 0, 0),
        dt,
        elapsed
      );
    } else if (this.phase === 'loading') {
      this.director.update(dt, elapsed);
      this.updateLoadingOverlay();
      this.world.updateWorld(
        this.droneModel.root.position,
        new THREE.Vector3(),
        0,
        new THREE.Vector3(1, 0, 0),
        dt,
        elapsed
      );
    } else if (this.phase === 'build' || this.phase === 'config') {
      if (this.phase === 'build') {
        this.director.update(dt, elapsed);
        this.engConsole.update(this.director.currentStep, this.director.stepProgress, this.director.benchRpms, dt);
      } else {
        this.updateFlightInputs(dt);
        if (isPlane) {
          this.planeModel.updateVisuals(
            12000,
            0.35,
            Math.sin(elapsed * 2) * 0.4,
            Math.cos(elapsed * 1.6) * 0.35,
            Math.sin(elapsed * 1.2) * 0.4,
            10,
            new THREE.Vector3(0, 8, 0),
            new THREE.Vector3(0, 0, -18),
            new THREE.Vector3(0, 0, 3),
            this.physics.telemetry.faults,
            false,
            dt,
            elapsed,
            0,
            1.0,
            120
          );
        }
      }
      this.world.updateWorld(
        this.getActiveVisualRoot().position,
        new THREE.Vector3(),
        0,
        new THREE.Vector3(this.physics.config.windSpeedMps, 0, 0),
        dt,
        elapsed
      );
    } else {
      this.updateFlightInputs(dt);
      this.raceManager.update(dt, this.physics.armed);

      this.prevDronePos.copy(this.physics.position);
      this.physics.step(
        dt,
        this.sticks,
        this.world.spatialGrid,
        this.world.getDynamicColliders(),
        this.world.waterZones
      );

      const activeRoot = this.getActiveVisualRoot();
      activeRoot.position.copy(this.physics.position);
      activeRoot.quaternion.copy(this.physics.quaternion);

      const t = this.physics.telemetry;
      if (isPlane) {
        this.planeModel.updateVisuals(
          t.motorRpms[0],
          t.afterburnerLevel,
          t.aileronDeflect,
          t.elevatorDeflect,
          t.rudderDeflect,
          t.totalThrustN,
          t.bodyLiftLocal,
          t.bodyVelocityLocal,
          t.bodyDragLocal,
          t.faults,
          false,
          dt,
          elapsed,
          t.airbrakeAmount,
          t.gForce,
          t.airspeedKmh
        );
      } else {
        this.droneModel.updateRotorsAndVectors(
          t.motorRpms,
          t.motorThrustsN,
          t.motorVrs,
          t.bodyVelocityLocal,
          t.bodyDragLocal,
          false,
          dt,
          elapsed
        );
        this.droneModel.updateDamageAndRepairFx(t.faults, dt, elapsed);
      }

      if (t.sonicBoomEvent) {
        this.sound.playSonicBoom();
        this.impactShakeTimer = Math.max(this.impactShakeTimer, 0.25);
        this.showSubAlert('⚡ ¡BOOM TRANSÓNICO (>232 KM/H)!', 2.0);
      }

      // Doppler shift in 3rd-person camera
      let doppler = 1.0;
      if (this.camMode !== 'fpv') {
        const toCam = this.camera.position.clone().sub(this.physics.position);
        const dist = toCam.length();
        if (dist > 0.5) {
          toCam.divideScalar(dist);
          const camVel = this.camera.position.clone().sub(this.prevCamPos).divideScalar(Math.max(0.005, dt));
          const relApproach = this.physics.velocity.clone().sub(camVel).dot(toCam);
          doppler = THREE.MathUtils.clamp(343 / Math.max(240, 343 - relApproach), 0.82, 1.22);
        }
      }

      this.sound.updateMotors(
        t.motorRpms,
        Math.min(1.0, t.vrsIntensity + t.destabLevel * 0.35 + t.stallIntensity * 0.4),
        t.airspeedKmh / 3.6,
        this.physics.armed,
        t.vehicleKind,
        t.afterburnerLevel,
        doppler
      );
      if (this.physics.armed) {
        const tp = this.world.getTrainPosition();
        if (tp) {
          this.sound.updateSpatialWorldAudio(this.physics.position, tp, dt);
        }
      }

      this.world.updateDynamicSunShadow(this.lights.sun, this.physics.position);
      if (this.atmosphere === 'storm') {
        this.lights.sun.intensity = 0.95 + this.world.getLightningIntensity() * 5.0;
        if (this.world.consumeThunderEvent()) this.sound.playThunder();
      }

      if (t.waterSplashEvent > 0) {
        this.world.emitWaterSplash(this.physics.position, t.waterSplashEvent);
        this.sound.playWaterSplash();
      }

      if (t.lastImpactSpeedKmh > 18 && t.lastImpactTier !== 'none') {
        this.sound.playCrashImpact(t.lastImpactSpeedKmh);
        if (!isPlane) this.droneModel.emitSnapSparks(new THREE.Vector3(0, 0.08, 0), 12);
        this.impactShakeTimer = 0.18;
        this.impactVignetteAlpha = 0.38;
        document.getElementById('impact-vignette')!.style.opacity = '0.38';
      }

      const trick = this.trickDetector.update(
        this.physics.position,
        this.physics.velocity,
        this.physics.quaternion,
        this.physics.omegaBody,
        t,
        this.world.getTrainPosition(),
        this.physics.armed,
        dt
      );
      if (trick) {
        this.sound.playTrickCombo(trick.combo);
        const box = document.getElementById('osd-trick-box')!;
        box.classList.toggle('epic', trick.tier === 'epic');
        document.getElementById('osd-trick-name')!.textContent = trick.name;
        document.getElementById('osd-trick-combo')!.textContent = `×${trick.combo}`;
        document.getElementById('osd-trick-pts')!.textContent = `+${trick.points}`;
      }

      // Dimensional Portal Fly-Through Detection!
      if (this.portalCooldown > 0) {
        this.portalCooldown = Math.max(0, this.portalCooldown - dt);
      } else {
        const crossedPortal = this.world.checkPortalCrossing(this.prevDronePos, this.physics.position);
        if (crossedPortal) {
          this.switchWorld(crossedPortal.targetWorld, true);
        }
      }

      // Turbo Boost Rings Detection (Apex Sky-Canyon Glide Launchers!)
      const boostRing = this.world.checkBoostRingPass(this.prevDronePos, this.physics.position);
      if (boostRing) {
        this.physics.applyBoostImpulse(boostRing.forward, boostRing.boostMps);
        this.sound.playBoostRing();
        this.boostFovKick = 12;
        this.impactShakeTimer = Math.max(this.impactShakeTimer, 0.16);
        this.showSubAlert(`⚡ ${boostRing.label}!`, 1.7);
      }

      if (this.world.checkGateCrossing(this.prevDronePos, this.physics.position)) {
        const split = this.raceManager.onGatePassed();
        this.sound.playGateChime();
        this.showSubAlert(
          split.lapCompleted
            ? `🏁 ¡VUELTA COMPLETADA EN ${split.lapTimeSec.toFixed(1)}s!`
            : `✓ GATE ${split.gateNum} / ${split.totalGates}`,
          1.8
        );
      }

      this.world.updateFlightTrail(
        this.physics.position,
        LIVERY_CATALOG[this.liveryId].trailHex,
        this.physics.armed && t.airspeedKmh > 14,
        this.atmosphere === 'night' || this.atmosphere === 'storm',
        dt
      );
      this.world.updateWorld(
        this.physics.position,
        this.physics.velocity,
        t.totalThrustN,
        t.windWorld,
        dt,
        elapsed
      );

      this.updateFlightHud(dt, elapsed);
    }

    this.postPipeline.setGogglesRfState('clean', 0, elapsed);
    this.updateCamera(dt, elapsed);
    this.postPipeline.render(this.renderer, this.scene, this.camera);
  };
}

new FpvSimulatorApp();
