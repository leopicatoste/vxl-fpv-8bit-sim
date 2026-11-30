import * as THREE from 'three';
import { PixelTextureSet } from '../graphics/PixelTextures';
import { ActiveFaultSummary } from '../physics/AeroPhysicsEngine';
import { LiverySpec } from './LiveryCatalog';

function addOutline(mesh: THREE.Mesh, color = 0x10141d): void {
  const edges = new THREE.EdgesGeometry(mesh.geometry, 32);
  mesh.add(new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color })));
}

/**
 * 8-Bit 3D VTOL Tilt-Rotor Aircraft (VXL-Osprey 6S)
 * - High-mounted straight/tapered wing with twin pivoting wingtip motor nacelles!
 * - Nacelles physically rotate 0° (Vertical Hover) <-> 90° (Forward Cruise Plane!) via [X]
 * - Animated V-tail ruddervators + twin glowing 3-blade tilt-rotors + rear thruster assist
 */
export class VtolModel3D {
  public readonly root = new THREE.Group();
  public readonly fpvCameraAnchor = new THREE.Object3D();
  public readonly cameraPivot = new THREE.Group();
  public readonly aeroVectorsGroup = new THREE.Group();

  private nacellePivots: THREE.Group[] = [];
  private rotorHubs: THREE.Group[] = [];
  private rotorBlurDiscs: THREE.Mesh[] = [];
  private vTailLeftPivot = new THREE.Group();
  private vTailRightPivot = new THREE.Group();
  private statusLeds: THREE.Mesh[] = [];
  private nightLight: THREE.PointLight;

  private primaryMat: THREE.MeshStandardMaterial;
  private secondaryMat: THREE.MeshStandardMaterial;
  private accentMat: THREE.MeshStandardMaterial;

  private liftArrow: THREE.Group;
  private thrustArrow: THREE.Group;
  private velocityArrow: THREE.Group;
  private repairShell: THREE.Mesh;
  private repairPulseLife = 0;
  private baseCamTiltDeg = 10;

  constructor(textures: PixelTextureSet) {
    this.primaryMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.42, metalness: 0.18 });
    this.secondaryMat = new THREE.MeshStandardMaterial({ color: 0x38d399, roughness: 0.38, metalness: 0.22 });
    this.accentMat = new THREE.MeshStandardMaterial({ color: 0xff6b2b, roughness: 0.4, metalness: 0.2 });
    const carbonMat = new THREE.MeshStandardMaterial({ map: textures.carbon, roughness: 0.45, metalness: 0.3 });
    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.75 });
    const canopyMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      roughness: 0.12,
      metalness: 0.65,
      emissive: 0x0c4a6e,
      emissiveIntensity: 0.4,
    });

    // 1. Tactical Osprey Fuselage
    const hull = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.14, 0.68), this.primaryMat);
    hull.position.set(0, 0.1, 0.02);
    hull.castShadow = true;
    addOutline(hull);

    const nose = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.11, 0.22), this.secondaryMat);
    nose.position.set(0, 0.095, -0.41);
    addOutline(nose);

    const canopy = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.075, 0.22), canopyMat);
    canopy.position.set(0, 0.18, -0.22);
    addOutline(canopy);

    // Nose FPV Camera
    this.cameraPivot.position.set(0, 0.15, -0.46);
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

    // 2. High-Mounted VTOL Main Wing
    const mainWing = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.032, 0.22), this.primaryMat);
    mainWing.position.set(0, 0.18, -0.02);
    mainWing.castShadow = true;
    addOutline(mainWing);

    const wingStripe = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.036, 0.055), this.accentMat);
    wingStripe.position.set(0, 0.182, -0.02);
    this.root.add(hull, nose, canopy, mainWing, wingStripe);

    // 3. Twin Pivoting Wingtip Tilt-Rotor Nacelles (rotate around X axis: 0 = Hover Up, -PI/2 = Forward Plane!)
    const bladeMat = new THREE.MeshStandardMaterial({ color: 0xffd54f, roughness: 0.35 });
    for (const side of [-1, 1]) {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.58, 0.18, -0.02);

      const pod = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.22, 0.11), carbonMat);
      addOutline(pod);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.045, 0.115), this.secondaryMat);
      cap.position.y = 0.09;

      const led = new THREE.Mesh(
        new THREE.BoxGeometry(0.032, 0.032, 0.032),
        new THREE.MeshBasicMaterial({ color: 0x38d399 })
      );
      led.position.set(side * 0.05, 0.04, -0.05);
      this.statusLeds.push(led);

      const hub = new THREE.Group();
      hub.position.set(0, 0.135, 0);
      const spinner = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.06, 6), this.accentMat);
      spinner.position.y = 0.03;
      hub.add(spinner);

      for (let b = 0; b < 3; b++) {
        const bp = new THREE.Group();
        bp.rotation.y = (b * Math.PI * 2) / 3;
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.008, 0.24), bladeMat);
        blade.position.z = 0.12;
        bp.add(blade);
        hub.add(bp);
      }

      const blur = new THREE.Mesh(
        new THREE.CylinderGeometry(0.245, 0.245, 0.006, 16),
        new THREE.MeshBasicMaterial({ color: 0x38d399, transparent: true, opacity: 0.0, depthWrite: false })
      );
      hub.add(blur);

      pivot.add(pod, cap, led, hub);
      this.nacellePivots.push(pivot);
      this.rotorHubs.push(hub);
      this.rotorBlurDiscs.push(blur);
      this.root.add(pivot);
    }

    // 4. Tail Boom + V-Tail with Animated Ruddervators + Rear Stabilizer Rotor
    const boom = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.075, 0.36), carbonMat);
    boom.position.set(0, 0.12, 0.48);
    addOutline(boom);
    this.root.add(boom);

    const vGeo = new THREE.BoxGeometry(0.22, 0.018, 0.12);
    for (const side of [-1, 1]) {
      const vp = side === -1 ? this.vTailLeftPivot : this.vTailRightPivot;
      vp.position.set(side * 0.04, 0.16, 0.6);
      vp.rotation.z = side * 0.56;
      const fin = new THREE.Mesh(vGeo, this.secondaryMat);
      fin.position.x = side * 0.11;
      addOutline(fin);
      vp.add(fin);
      this.root.add(vp);
    }

    // Rear lift-fan ring embedded in tail boom (provides crisp hover pitch authority!)
    const tailRing = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.014, 6, 12), darkMetal);
    tailRing.rotation.x = Math.PI * 0.5;
    tailRing.position.set(0, 0.12, 0.55);
    this.root.add(tailRing);

    // Landing Skids
    for (const side of [-1, 1]) {
      const skid = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.026, 0.42), darkMetal);
      skid.position.set(side * 0.11, 0.013, 0);
      this.root.add(skid);
    }

    this.nightLight = new THREE.PointLight(0x38d399, 0, 26);
    this.nightLight.position.set(0, 0.08, -0.58);
    this.root.add(this.nightLight);

    // Aero Vectors
    this.liftArrow = this.createArrow(0x38bdf8);
    this.thrustArrow = this.createArrow(0xffd54f);
    this.velocityArrow = this.createArrow(0x38d399);
    this.aeroVectorsGroup.add(this.liftArrow, this.thrustArrow, this.velocityArrow);
    this.aeroVectorsGroup.visible = false;
    this.root.add(this.aeroVectorsGroup);

    this.repairShell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.72, 0),
      new THREE.MeshBasicMaterial({ color: 0x38d399, wireframe: true, transparent: true, opacity: 0 })
    );
    this.repairShell.position.set(0, 0.12, 0);
    this.repairShell.visible = false;
    this.root.add(this.repairShell);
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
    this.primaryMat.color.setHex(livery.primaryHex);
    this.secondaryMat.color.setHex(livery.secondaryHex);
    this.accentMat.color.setHex(livery.accentHex);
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
  }

  public updateVisuals(
    rpm: number,
    vtolTiltBlend: number, // 0 = Hover (up), 1 = Plane (forward 90 deg!)
    elevator: number,
    rudder: number,
    totalThrustN: number,
    liftLocal: THREE.Vector3,
    velLocal: THREE.Vector3,
    faults: ActiveFaultSummary,
    showVectors: boolean,
    dt: number
  ): void {
    // 1. Physically rotate both wingtip nacelles 0 -> -90 deg!
    const targetPitchRad = -vtolTiltBlend * Math.PI * 0.5;
    for (let i = 0; i < this.nacellePivots.length; i++) {
      this.nacellePivots[i].rotation.x = targetPitchRad;
      const spin = ((rpm * Math.PI * 2) / 60) * dt;
      this.rotorHubs[i].rotation.y += Math.min(1.5, spin) * (i === 0 ? 1 : -1);
      const blurMat = this.rotorBlurDiscs[i].material as THREE.MeshBasicMaterial;
      blurMat.opacity = THREE.MathUtils.clamp((rpm - 2000) / 18000, 0, 0.36);
      blurMat.color.setHex(vtolTiltBlend > 0.5 ? 0x38bdf8 : 0x38d399);
    }

    // 2. Status LEDs shift Emerald (Hover) -> Gold (Transition) -> Cyan (Plane Cruise)!
    const ledHex = vtolTiltBlend < 0.15 ? 0x38d399 : vtolTiltBlend > 0.85 ? 0x38bdf8 : 0xffd54f;
    for (const l of this.statusLeds) {
      (l.material as THREE.MeshBasicMaterial).color.setHex(ledHex);
    }

    // 3. Animate V-Tail ruddervators
    this.vTailLeftPivot.rotation.x = (-elevator + rudder * 0.6) * 0.35;
    this.vTailRightPivot.rotation.x = (-elevator - rudder * 0.6) * 0.35;

    // 4. Camera tilt + repair shell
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
    if (this.repairPulseLife > 0) {
      this.repairPulseLife = Math.max(0, this.repairPulseLife - dt * 2.2);
      this.repairShell.scale.setScalar(0.55 + (1 - this.repairPulseLife) * 1.5);
      this.repairShell.rotation.y += dt * 7;
      (this.repairShell.material as THREE.MeshBasicMaterial).opacity = this.repairPulseLife * 0.9;
      if (this.repairPulseLife <= 0) this.repairShell.visible = false;
    }

    this.aeroVectorsGroup.visible = showVectors;
    if (!showVectors) return;

    const upVec = new THREE.Vector3(0, 1, 0);
    const thrustDir = new THREE.Vector3(0, Math.cos(vtolTiltBlend * Math.PI * 0.5), -Math.sin(vtolTiltBlend * Math.PI * 0.5));
    this.thrustArrow.visible = totalThrustN > 0.5;
    this.thrustArrow.position.set(0, 0.18, 0);
    this.thrustArrow.quaternion.setFromUnitVectors(upVec, thrustDir.normalize());
    this.thrustArrow.scale.set(1, THREE.MathUtils.clamp(totalThrustN / 22, 0.1, 1.6), 1);

    const liftMag = liftLocal.length();
    this.liftArrow.visible = liftMag > 0.6;
    if (liftMag > 0.6) {
      this.liftArrow.position.set(0, 0.22, 0);
      this.liftArrow.quaternion.setFromUnitVectors(upVec, liftLocal.clone().normalize());
      this.liftArrow.scale.set(1, THREE.MathUtils.clamp(liftMag / 22, 0.12, 1.6), 1);
    }

    const spd = velLocal.length();
    this.velocityArrow.visible = spd > 1.0;
    if (spd > 1.0) {
      this.velocityArrow.position.set(0, 0.14, 0);
      this.velocityArrow.quaternion.setFromUnitVectors(upVec, velLocal.clone().normalize());
      this.velocityArrow.scale.set(1, THREE.MathUtils.clamp(spd * 0.035, 0.15, 1.5), 1);
    }
  }
}
