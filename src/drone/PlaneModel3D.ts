import * as THREE from 'three';
import { PixelTextureSet } from '../graphics/PixelTextures';
import { ActiveFaultSummary } from '../physics/AeroPhysicsEngine';
import { LiverySpec } from './LiveryCatalog';

function addOutline(mesh: THREE.Mesh, color = 0x10141d): void {
  const edges = new THREE.EdgesGeometry(mesh.geometry, 32);
  mesh.add(new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color })));
}

/**
 * High-Power 8-Bit 3D Fixed-Wing FPV Sport Jet (VXL-Talon 6S)
 * - Swept wings with animated Left/Right Ailerons, Elevator, and Twin Rudders
 * - Twin rear EDF / pusher nozzles with spinning fans & dynamic multi-stage 8-bit Afterburner flame!
 * - Nose HD FPV Camera mount aligned to -Z forward
 * - Live 3D Aerodynamic Vectors (Lift, Thrust, Velocity, Drag)
 * - Night-mode navigation strobe LEDs & under-nose light
 */
export class PlaneModel3D {
  public readonly root = new THREE.Group();
  public readonly fpvCameraAnchor = new THREE.Object3D();
  public readonly cameraPivot = new THREE.Group();
  public readonly aeroVectorsGroup = new THREE.Group();

  private aileronLeftPivot = new THREE.Group();
  private aileronRightPivot = new THREE.Group();
  private elevatorPivot = new THREE.Group();
  private rudderLeftPivot = new THREE.Group();
  private rudderRightPivot = new THREE.Group();
  private airbrakePivot = new THREE.Group();

  private turbineFans: THREE.Object3D[] = [];
  private afterburnerCones: THREE.Mesh[] = [];
  private afterburnerCores: THREE.Mesh[] = [];
  private wingtipLights: THREE.Mesh[] = [];
  private vortexRibbons: THREE.Mesh[] = [];
  private machCone!: THREE.Mesh;
  private bodyWhiteMat!: THREE.MeshStandardMaterial;
  private crimsonMat!: THREE.MeshStandardMaterial;
  private orangeMat!: THREE.MeshStandardMaterial;
  private nightLight: THREE.PointLight;

  private liftArrow: THREE.Group;
  private thrustArrow: THREE.Group;
  private velocityArrow: THREE.Group;
  private dragArrow: THREE.Group;

  private repairShell: THREE.Mesh;
  private repairPulseLife = 0;
  private baseCamTiltDeg = 5;

  private fireParticles: { mesh: THREE.Mesh; vel: THREE.Vector3; life: number; isSmoke: boolean }[] = [];
  private fireCursor = 0;

  constructor(textures: PixelTextureSet) {
    const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.42, metalness: 0.18 });
    const carbonMat = new THREE.MeshStandardMaterial({ map: textures.carbon, roughness: 0.45, metalness: 0.3 });
    const crimsonMat = new THREE.MeshStandardMaterial({ color: 0xff3b5c, roughness: 0.38, metalness: 0.2 });
    const orangeMat = new THREE.MeshStandardMaterial({ color: 0xff6b2b, roughness: 0.42, metalness: 0.15 });
    this.bodyWhiteMat = bodyWhite;
    this.crimsonMat = crimsonMat;
    this.orangeMat = orangeMat;
    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.75 });
    const canopyMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      roughness: 0.12,
      metalness: 0.65,
      emissive: 0x0c4a6e,
      emissiveIntensity: 0.35,
    });

    // 1. Sleek Fighter/FPV Fuselage (aligned with -Z forward, +Y up)
    const mainFuselage = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 0.72), bodyWhite);
    mainFuselage.position.set(0, 0.08, 0.02);
    mainFuselage.castShadow = true;
    addOutline(mainFuselage);

    const noseMid = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.095, 0.24), crimsonMat);
    noseMid.position.set(0, 0.075, -0.44);
    addOutline(noseMid);

    const noseTip = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.06, 0.14), darkMetal);
    noseTip.position.set(0, 0.068, -0.61);
    addOutline(noseTip);

    // Nose FPV Camera Pod & Anchor
    this.cameraPivot.position.set(0, 0.135, -0.46);
    const camBox = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.048, 0.055), darkMetal);
    addOutline(camBox);
    const lens = new THREE.Mesh(
      new THREE.BoxGeometry(0.032, 0.032, 0.015),
      new THREE.MeshBasicMaterial({ map: textures.camLens })
    );
    lens.position.set(0, 0, -0.032);
    this.cameraPivot.add(camBox, lens);
    this.fpvCameraAnchor.position.set(0, 0.012, -0.075);
    this.cameraPivot.add(this.fpvCameraAnchor);
    this.root.add(this.cameraPivot);

    // Tinted 8-Bit Cockpit Canopy
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.075, 0.28), canopyMat);
    canopy.position.set(0, 0.165, -0.18);
    addOutline(canopy);

    // Spine dorsal stripe
    const spine = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.045, 0.42), crimsonMat);
    spine.position.set(0, 0.155, 0.16);
    addOutline(spine);

    // Side EDF Air Intakes
    for (const side of [-1, 1]) {
      const intake = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.085, 0.34), carbonMat);
      intake.position.set(side * 0.11, 0.075, -0.02);
      addOutline(intake);
      const lip = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.09, 0.04), orangeMat);
      lip.position.set(side * 0.11, 0.075, -0.19);
      this.root.add(intake, lip);
    }

    // 2. Swept High-Speed Main Wings (Total span ~1.22m in model units)
    for (const side of [-1, 1]) {
      const wingRoot = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.024, 0.30), bodyWhite);
      wingRoot.position.set(side * 0.24, 0.08, 0.03);
      wingRoot.rotation.y = side * -0.22;
      wingRoot.castShadow = true;
      addOutline(wingRoot);

      const wingOuter = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.018, 0.21), crimsonMat);
      wingOuter.position.set(side * 0.48, 0.092, 0.11);
      wingOuter.rotation.y = side * -0.32;
      wingOuter.rotation.z = side * 0.06; // subtle dihedral
      wingOuter.castShadow = true;
      addOutline(wingOuter);

      // Carbon winglet + glowing navigation strobe
      const winglet = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.11, 0.16), carbonMat);
      winglet.position.set(side * 0.61, 0.135, 0.16);
      winglet.rotation.z = side * -0.2;
      addOutline(winglet);

      const navLight = new THREE.Mesh(
        new THREE.BoxGeometry(0.028, 0.028, 0.045),
        new THREE.MeshBasicMaterial({ color: side === 1 ? 0x38d399 : 0xff3b5c })
      );
      navLight.position.set(side * 0.625, 0.185, 0.16);
      this.wingtipLights.push(navLight);

      // Under-wing racing stripe
      const stripe = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.026, 0.05),
        new THREE.MeshBasicMaterial({ color: 0xffd54f })
      );
      stripe.position.set(side * 0.36, 0.084, 0.03);
      stripe.rotation.y = side * -0.26;

      this.root.add(wingRoot, wingOuter, winglet, navLight, stripe);
    }

    // Animated Left & Right Ailerons
    const ailGeo = new THREE.BoxGeometry(0.22, 0.014, 0.065);
    ailGeo.translate(0, 0, 0.032);
    const ailMat = new THREE.MeshStandardMaterial({ color: 0xffd54f, roughness: 0.45 });

    this.aileronLeftPivot.position.set(-0.42, 0.088, 0.21);
    const ailL = new THREE.Mesh(ailGeo, ailMat);
    addOutline(ailL);
    this.aileronLeftPivot.add(ailL);

    this.aileronRightPivot.position.set(0.42, 0.088, 0.21);
    const ailR = new THREE.Mesh(ailGeo, ailMat);
    addOutline(ailR);
    this.aileronRightPivot.add(ailR);
    this.root.add(this.aileronLeftPivot, this.aileronRightPivot);

    // 3. Horizontal Tailplane + Animated Elevator + Twin Canted Vertical Fins w/ Animated Rudders
    const hStab = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.016, 0.12), bodyWhite);
    hStab.position.set(0, 0.10, 0.37);
    addOutline(hStab);
    this.root.add(hStab);

    const elevGeo = new THREE.BoxGeometry(0.44, 0.014, 0.062);
    elevGeo.translate(0, 0, 0.031);
    this.elevatorPivot.position.set(0, 0.10, 0.43);
    const elevMesh = new THREE.Mesh(elevGeo, orangeMat);
    addOutline(elevMesh);
    this.elevatorPivot.add(elevMesh);
    this.root.add(this.elevatorPivot);

    for (const side of [-1, 1]) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.18, 0.16), crimsonMat);
      fin.position.set(side * 0.14, 0.19, 0.36);
      fin.rotation.z = side * -0.22;
      addOutline(fin);
      this.root.add(fin);

      const rudGeo = new THREE.BoxGeometry(0.016, 0.15, 0.055);
      rudGeo.translate(0, 0, 0.028);
      const rudPivot = side === -1 ? this.rudderLeftPivot : this.rudderRightPivot;
      rudPivot.position.set(side * 0.15, 0.19, 0.44);
      rudPivot.rotation.z = side * -0.22;
      const rudMesh = new THREE.Mesh(rudGeo, ailMat);
      addOutline(rudMesh);
      rudPivot.add(rudMesh);
      this.root.add(rudPivot);
    }

    // 4. Twin 6S High-Power EDF Thruster Nozzles + Spinning Fans + Afterburner Plumes
    for (const side of [-1, 1]) {
      const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.042, 0.12, 8), darkMetal);
      nozzle.rotation.x = Math.PI * 0.5;
      nozzle.position.set(side * 0.062, 0.075, 0.41);
      addOutline(nozzle);

      const fan = new THREE.Group();
      fan.position.set(side * 0.062, 0.075, 0.43);
      for (let b = 0; b < 4; b++) {
        const bl = new THREE.Mesh(
          new THREE.BoxGeometry(0.072, 0.01, 0.012),
          new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
        );
        bl.rotation.z = (b * Math.PI) / 4;
        fan.add(bl);
      }
      this.turbineFans.push(fan);

      // Outer orange/cyan afterburner cone
      const abGeo = new THREE.ConeGeometry(0.044, 0.38, 6);
      abGeo.rotateX(Math.PI * 0.5);
      abGeo.translate(0, 0, 0.19);
      const abCone = new THREE.Mesh(
        abGeo,
        new THREE.MeshBasicMaterial({ color: 0xff6b2b, transparent: true, opacity: 0.85 })
      );
      abCone.position.set(side * 0.062, 0.075, 0.46);
      abCone.visible = false;
      this.afterburnerCones.push(abCone);

      // Inner incandescent cyan/white Mach diamond core
      const coreGeo = new THREE.ConeGeometry(0.025, 0.24, 6);
      coreGeo.rotateX(Math.PI * 0.5);
      coreGeo.translate(0, 0, 0.12);
      const abCore = new THREE.Mesh(
        coreGeo,
        new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.95 })
      );
      abCore.position.set(side * 0.062, 0.075, 0.46);
      abCore.visible = false;
      this.afterburnerCores.push(abCore);

      this.root.add(nozzle, fan, abCone, abCore);
    }

    // 5. Sleek Belly Landing Skids
    for (const side of [-1, 1]) {
      const skid = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.024, 0.36), darkMetal);
      skid.position.set(side * 0.08, 0.012, -0.02);
      this.root.add(skid);
    }

    this.root.add(mainFuselage, noseMid, noseTip, canopy, spine);

    // Animated Dorsal Airbrake Panel (deploys on [X]!)
    this.airbrakePivot.position.set(0, 0.175, 0.08);
    const brakeGeo = new THREE.BoxGeometry(0.11, 0.016, 0.22);
    brakeGeo.translate(0, 0, 0.11);
    const brakeMesh = new THREE.Mesh(brakeGeo, orangeMat);
    addOutline(brakeMesh);
    this.airbrakePivot.add(brakeMesh);
    this.root.add(this.airbrakePivot);

    // Wingtip 3.5G+ Vortex Contrails
    for (const side of [-1, 1]) {
      const vGeo = new THREE.BoxGeometry(0.018, 0.018, 1.35);
      vGeo.translate(0, 0, 0.68);
      const vMesh = new THREE.Mesh(
        vGeo,
        new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.0, depthWrite: false })
      );
      vMesh.position.set(side * 0.62, 0.18, 0.18);
      vMesh.visible = false;
      this.vortexRibbons.push(vMesh);
      this.root.add(vMesh);
    }

    // 8-Bit Transonic Vapor Cone (Mach Cone at >232 km/h!)
    const coneGeo = new THREE.ConeGeometry(0.56, 0.48, 10, 1, true);
    coneGeo.rotateX(-Math.PI * 0.5);
    this.machCone = new THREE.Mesh(
      coneGeo,
      new THREE.MeshBasicMaterial({
        color: 0xe0f7ff,
        transparent: true,
        opacity: 0.0,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    this.machCone.position.set(0, 0.09, 0.05);
    this.machCone.visible = false;
    this.root.add(this.machCone);

    // Night headlight / glow
    this.nightLight = new THREE.PointLight(0x38bdf8, 0, 26);
    this.nightLight.position.set(0, 0.06, -0.68);
    this.root.add(this.nightLight);

    // 6. Aerodynamic Force Vectors (Lift = Cyan, Thrust = Gold, Velocity = Mint, Drag = Orange)
    this.liftArrow = this.createArrow(0x38bdf8);
    this.thrustArrow = this.createArrow(0xffd54f);
    this.velocityArrow = this.createArrow(0x38d399);
    this.dragArrow = this.createArrow(0xff5a1f);
    this.aeroVectorsGroup.add(this.liftArrow, this.thrustArrow, this.velocityArrow, this.dragArrow);
    this.aeroVectorsGroup.visible = false;
    this.root.add(this.aeroVectorsGroup);

    // 7. Mid-air Nano-Repair Shell & Fire FX pool
    this.repairShell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.68, 0),
      new THREE.MeshBasicMaterial({ color: 0x38d399, wireframe: true, transparent: true, opacity: 0 })
    );
    this.repairShell.position.set(0, 0.1, 0);
    this.repairShell.visible = false;
    this.root.add(this.repairShell);

    const fGeo = new THREE.BoxGeometry(0.055, 0.055, 0.055);
    for (let i = 0; i < 24; i++) {
      const isSmoke = i >= 12;
      const m = new THREE.Mesh(
        fGeo,
        new THREE.MeshBasicMaterial({
          color: isSmoke ? 0x334155 : i % 2 === 0 ? 0xff5a1f : 0xffd54f,
          transparent: true,
          opacity: 0.85,
        })
      );
      m.visible = false;
      this.root.add(m);
      this.fireParticles.push({ mesh: m, vel: new THREE.Vector3(), life: 0, isSmoke });
    }
  }

  private createArrow(hex: number): THREE.Group {
    const g = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({ color: hex });
    const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.018, 1.0, 0.018), mat);
    shaft.position.y = 0.5;
    const head = new THREE.Mesh(new THREE.ConeGeometry(0.048, 0.14, 4), mat);
    head.position.y = 1.05;
    g.add(shaft, head);
    return g;
  }

  public applyLivery(livery: LiverySpec): void {
    this.bodyWhiteMat.color.setHex(livery.primaryHex);
    this.crimsonMat.color.setHex(livery.secondaryHex);
    this.orangeMat.color.setHex(livery.accentHex);
  }

  public setCameraTiltDeg(deg: number): void {
    this.baseCamTiltDeg = deg;
    this.cameraPivot.rotation.x = THREE.MathUtils.degToRad(deg);
    this.cameraPivot.rotation.z = 0;
  }

  public setNightMode(isNight: boolean): void {
    this.nightLight.intensity = isNight ? 3.2 : 0;
  }

  public triggerMidAirRepairFx(): void {
    this.repairShell.visible = true;
    this.repairPulseLife = 1.0;
    for (const p of this.fireParticles) {
      p.life = 0;
      p.mesh.visible = false;
    }
  }

  public updateVisuals(
    rpm: number,
    afterburnerLevel: number,
    aileron: number,
    elevator: number,
    rudder: number,
    totalThrustN: number,
    liftLocal: THREE.Vector3,
    velLocal: THREE.Vector3,
    dragLocal: THREE.Vector3,
    faults: ActiveFaultSummary,
    showVectors: boolean,
    dt: number,
    timeSec: number,
    airbrakeAmount = 0,
    gForce = 1.0,
    airspeedKmh = 0
  ): void {
    // 1. Animate control surfaces & dorsal airbrake!
    const maxDefl = 0.52;
    this.aileronLeftPivot.rotation.x = aileron * maxDefl + airbrakeAmount * 0.28;
    this.aileronRightPivot.rotation.x = -aileron * maxDefl + airbrakeAmount * 0.28;
    this.elevatorPivot.rotation.x = -elevator * maxDefl;
    this.rudderLeftPivot.rotation.y = -rudder * maxDefl;
    this.rudderRightPivot.rotation.y = -rudder * maxDefl;
    this.airbrakePivot.rotation.x = THREE.MathUtils.lerp(
      this.airbrakePivot.rotation.x,
      airbrakeAmount * 0.92,
      Math.min(1, dt * 12)
    );

    // Wingtip G-Force Vortex Contrails (>3.2G & fast)
    const vortexOp = THREE.MathUtils.clamp((gForce - 3.0) / 3.0, 0, 0.72) * THREE.MathUtils.clamp((airspeedKmh - 90) / 80, 0, 1);
    for (const v of this.vortexRibbons) {
      v.visible = vortexOp > 0.04;
      if (v.visible) {
        (v.material as THREE.MeshBasicMaterial).opacity = vortexOp;
        v.scale.z = 0.6 + (airspeedKmh / 240) * 1.4;
      }
    }

    // Transonic Vapor Cone (>230 km/h!)
    const machOp = THREE.MathUtils.clamp((airspeedKmh - 226) / 28, 0, 0.42);
    this.machCone.visible = machOp > 0.03;
    if (this.machCone.visible) {
      (this.machCone.material as THREE.MeshBasicMaterial).opacity = machOp * (0.85 + Math.sin(timeSec * 45) * 0.15);
      this.machCone.rotation.z = timeSec * 6;
    }

    // 2. Spin twin EDF turbine fans & pulse afterburner flames!
    const spinStep = ((rpm * Math.PI * 2) / 60) * dt;
    for (let i = 0; i < this.turbineFans.length; i++) {
      this.turbineFans[i].rotation.z += Math.min(1.6, spinStep) * (i === 0 ? 1 : -1);
    }

    const showFlame = rpm > 6500;
    const flicker = 0.85 + Math.sin(timeSec * 58) * 0.18 + Math.cos(timeSec * 83) * 0.1;
    const lenScale = showFlame ? (0.35 + afterburnerLevel * 1.45) * flicker : 0;
    for (let i = 0; i < this.afterburnerCones.length; i++) {
      const cone = this.afterburnerCones[i];
      const core = this.afterburnerCores[i];
      cone.visible = showFlame;
      core.visible = showFlame && afterburnerLevel > 0.15;
      if (showFlame) {
        cone.scale.set(0.8 + afterburnerLevel * 0.45, 0.8 + afterburnerLevel * 0.45, lenScale);
        core.scale.set(0.85, 0.85, lenScale * 0.82);
        (cone.material as THREE.MeshBasicMaterial).color.setHex(
          afterburnerLevel > 0.55 ? 0x38bdf8 : 0xff6b2b
        );
      }
    }

    // 3. Strobe wingtip lights
    const strobe = Math.floor(timeSec * 4) % 3 !== 0;
    for (const l of this.wingtipLights) l.visible = strobe;

    // 4. Camera damage tilt
    this.cameraPivot.rotation.x = THREE.MathUtils.lerp(
      this.cameraPivot.rotation.x,
      THREE.MathUtils.degToRad(this.baseCamTiltDeg + faults.camTiltOffsetDeg),
      Math.min(1, dt * 14)
    );
    this.cameraPivot.rotation.z = THREE.MathUtils.lerp(
      this.cameraPivot.rotation.z,
      THREE.MathUtils.degToRad(faults.camRollOffsetDeg),
      Math.min(1, dt * 14)
    );

    // 5. Repair pulse & fire FX
    if (this.repairPulseLife > 0) {
      this.repairPulseLife = Math.max(0, this.repairPulseLife - dt * 2.2);
      this.repairShell.scale.setScalar(0.55 + (1 - this.repairPulseLife) * 1.5);
      this.repairShell.rotation.y += dt * 7;
      (this.repairShell.material as THREE.MeshBasicMaterial).opacity = this.repairPulseLife * 0.9;
      if (this.repairPulseLife <= 0) this.repairShell.visible = false;
    }

    if (faults.onFire) {
      const p = this.fireParticles[this.fireCursor];
      this.fireCursor = (this.fireCursor + 1) % this.fireParticles.length;
      p.mesh.visible = true;
      p.mesh.position.set((Math.random() - 0.5) * 0.14, 0.1, 0.36);
      p.vel.set((Math.random() - 0.5) * 0.8, 0.6 + Math.random() * 0.9, 1.8 + Math.random());
      p.life = p.isSmoke ? 0.5 : 0.25;
    }
    for (const p of this.fireParticles) {
      if (p.life > 0) {
        p.life -= dt;
        p.mesh.position.addScaledVector(p.vel, dt);
        if (p.life <= 0) p.mesh.visible = false;
      }
    }

    // 6. Aerodynamic Vectors
    this.aeroVectorsGroup.visible = showVectors;
    if (!showVectors) return;

    const upVec = new THREE.Vector3(0, 1, 0);

    // Thrust vector (-Z forward)
    this.thrustArrow.visible = totalThrustN > 0.5;
    this.thrustArrow.position.set(0, 0.08, 0.42);
    this.thrustArrow.quaternion.setFromUnitVectors(upVec, new THREE.Vector3(0, 0, -1));
    this.thrustArrow.scale.set(1, THREE.MathUtils.clamp(totalThrustN / 18, 0.1, 1.6), 1);

    // Lift vector
    const liftMag = liftLocal.length();
    this.liftArrow.visible = liftMag > 0.6;
    if (liftMag > 0.6) {
      this.liftArrow.position.set(0, 0.12, 0.04);
      this.liftArrow.quaternion.setFromUnitVectors(upVec, liftLocal.clone().normalize());
      this.liftArrow.scale.set(1, THREE.MathUtils.clamp(liftMag / 22, 0.12, 1.7), 1);
    }

    // Velocity vector
    const spd = velLocal.length();
    this.velocityArrow.visible = spd > 1.2;
    if (spd > 1.2) {
      this.velocityArrow.position.set(0, 0.12, 0);
      this.velocityArrow.quaternion.setFromUnitVectors(upVec, velLocal.clone().normalize());
      this.velocityArrow.scale.set(1, THREE.MathUtils.clamp(spd * 0.032, 0.15, 1.5), 1);
    }

    // Drag vector
    const dMag = dragLocal.length();
    this.dragArrow.visible = dMag > 0.5;
    if (dMag > 0.5) {
      this.dragArrow.position.set(0, 0.12, 0);
      this.dragArrow.quaternion.setFromUnitVectors(upVec, dragLocal.clone().normalize());
      this.dragArrow.scale.set(1, THREE.MathUtils.clamp(dMag * 0.09, 0.12, 1.4), 1);
    }
  }
}
