import * as THREE from 'three';

function makePixelCanvas(
  w: number,
  h: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
  repeatX = 1,
  repeatY = 1,
  alwaysRepeat = false
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;
  draw(ctx, w, h);

  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.colorSpace = THREE.SRGBColorSpace;
  if (repeatX > 1 || repeatY > 1 || alwaysRepeat) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

export interface PixelTextureSet {
  // Drone hardware textures
  carbon: THREE.CanvasTexture;
  escPcb: THREE.CanvasTexture;
  fcPcb: THREE.CanvasTexture;
  lipoTop: THREE.CanvasTexture;
  lipoSide: THREE.CanvasTexture;
  copperCoil: THREE.CanvasTexture;
  motorBell: THREE.CanvasTexture;
  camLens: THREE.CanvasTexture;
  vtxHeatSink: THREE.CanvasTexture;
  // High-Detail Hi-Bit World Textures
  groundField: THREE.CanvasTexture;
  launchpad: THREE.CanvasTexture;
  gateStripe: THREE.CanvasTexture;
  bark: THREE.CanvasTexture;
  foliage: THREE.CanvasTexture;
  pineFoliage: THREE.CanvasTexture;
  towerWall: THREE.CanvasTexture;
  skyscraperGlass: THREE.CanvasTexture;
  asphaltRoad: THREE.CanvasTexture;
  concreteBando: THREE.CanvasTexture;
  bandoGraffiti: THREE.CanvasTexture;
  brickFactory: THREE.CanvasTexture;
  containerRib: THREE.CanvasTexture;
  hazardStripe: THREE.CanvasTexture;
  cliffRock: THREE.CanvasTexture;
  waterCanal: THREE.CanvasTexture;
  waterfallPixel: THREE.CanvasTexture;
  steelTruss: THREE.CanvasTexture;
  roofMetal: THREE.CanvasTexture;
  neonBillboard: THREE.CanvasTexture;
  // Portal & Apex Grand Circuit Hi-Bit Textures
  portalSignApex: THREE.CanvasTexture;
  portalSignMegapark: THREE.CanvasTexture;
  raceChecker: THREE.CanvasTexture;
  sandstoneCliff: THREE.CanvasTexture;
  templeStone: THREE.CanvasTexture;
  cyberTrack: THREE.CanvasTexture;
  sponsorBanner: THREE.CanvasTexture;
}

export function createPixelTextures(): PixelTextureSet {
  // 1. Crisp Illuminated 3K Carbon Fiber Weave
  const carbon = makePixelCanvas(
    16,
    16,
    (ctx) => {
      const palette = ['#2a313e', '#3b4456', '#4d586e', '#1f242e'];
      for (let y = 0; y < 16; y++) {
        for (let x = 0; x < 16; x++) {
          const diag = (x + y) % 4;
          ctx.fillStyle = palette[diag];
          ctx.fillRect(x, y, 1, 1);
        }
      }
      ctx.fillStyle = '#68758f';
      for (let i = 0; i < 16; i += 4) {
        ctx.fillRect(i, (i + 1) % 16, 2, 1);
      }
    },
    4,
    4
  );

  // 2. 4-in-1 ESC PCB
  const escPcb = makePixelCanvas(32, 32, (ctx) => {
    ctx.fillStyle = '#1d364a';
    ctx.fillRect(0, 0, 32, 32);
    ctx.strokeStyle = '#335c7d';
    ctx.strokeRect(2, 2, 28, 28);
    ctx.fillStyle = '#ffd54f';
    for (let i = 0; i < 6; i++) {
      const py = 4 + i * 4;
      ctx.fillRect(1, py, 3, 3);
      ctx.fillRect(28, py, 3, 3);
    }
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        ctx.fillStyle = '#2d3748';
        ctx.fillRect(6 + c * 5, 5 + r * 6, 4, 4);
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(6 + c * 5, 5 + r * 6, 1, 4);
      }
    }
  });

  // 3. Flight Controller F722 PCB
  const fcPcb = makePixelCanvas(32, 32, (ctx) => {
    ctx.fillStyle = '#1b263b';
    ctx.fillRect(0, 0, 32, 32);
    ctx.fillStyle = '#e09f3e';
    ctx.fillRect(4, 15, 24, 1);
    ctx.fillRect(15, 4, 1, 24);
    ctx.fillRect(8, 8, 16, 1);
    ctx.fillRect(8, 23, 16, 1);
    ctx.fillStyle = '#2f384a';
    ctx.fillRect(10, 10, 12, 12);
    ctx.fillStyle = '#e2e8f0';
    for (let p = 11; p < 21; p += 2) {
      ctx.fillRect(p, 9, 1, 1);
      ctx.fillRect(p, 22, 1, 1);
      ctx.fillRect(9, p, 1, 1);
      ctx.fillRect(22, p, 1, 1);
    }
    ctx.fillStyle = '#ff5a1f';
    ctx.fillRect(12, 12, 2, 2);
    ctx.fillStyle = '#ffd54f';
    for (const [hx, hy] of [
      [2, 2],
      [27, 2],
      [2, 27],
      [27, 27],
    ]) {
      ctx.fillRect(hx, hy, 3, 3);
      ctx.fillStyle = '#0c0f14';
      ctx.fillRect(hx + 1, hy + 1, 1, 1);
      ctx.fillStyle = '#ffd54f';
    }
  });

  // 4. LiPo 6S Label Top & Side
  const lipoTop = makePixelCanvas(64, 32, (ctx) => {
    ctx.fillStyle = '#222836';
    ctx.fillRect(0, 0, 64, 32);
    ctx.fillStyle = '#ff6b2b';
    ctx.fillRect(3, 3, 58, 11);
    ctx.fillStyle = '#ffd54f';
    ctx.fillRect(3, 16, 38, 10);
    ctx.fillStyle = '#f8f5ec';
    ctx.fillRect(43, 16, 18, 10);
    ctx.fillStyle = '#141820';
    ctx.fillRect(7, 5, 7, 7);
    ctx.fillRect(17, 5, 7, 7);
    ctx.fillRect(28, 6, 26, 5);
    ctx.fillRect(7, 19, 28, 4);
  });

  const lipoSide = makePixelCanvas(64, 24, (ctx) => {
    ctx.fillStyle = '#202634';
    ctx.fillRect(0, 0, 64, 24);
    for (let c = 1; c < 6; c++) {
      ctx.fillStyle = '#384359';
      ctx.fillRect(0, c * 4, 64, 1);
    }
    ctx.fillStyle = '#ff6b2b';
    ctx.fillRect(4, 6, 56, 6);
    ctx.fillStyle = '#ffd54f';
    ctx.fillRect(4, 14, 34, 4);
  });

  // 5. Copper Stator Windings
  const copperCoil = makePixelCanvas(
    16,
    16,
    (ctx) => {
      ctx.fillStyle = '#d97222';
      ctx.fillRect(0, 0, 16, 16);
      for (let x = 0; x < 16; x += 2) {
        ctx.fillStyle = x % 4 === 0 ? '#ffa94d' : '#9c470c';
        ctx.fillRect(x, 1, 1, 14);
      }
    },
    3,
    1
  );

  // 6. Machined Motor Bell
  const motorBell = makePixelCanvas(32, 16, (ctx) => {
    ctx.fillStyle = '#363f52';
    ctx.fillRect(0, 0, 32, 16);
    ctx.fillStyle = '#ff6b2b';
    ctx.fillRect(0, 0, 32, 3);
    ctx.fillRect(0, 13, 32, 3);
    ctx.fillStyle = '#181c24';
    for (let x = 2; x < 32; x += 6) ctx.fillRect(x, 4, 3, 8);
    ctx.fillStyle = '#94a3b8';
    for (let x = 5; x < 32; x += 6) ctx.fillRect(x, 4, 1, 8);
  });

  // 7. FPV Camera Glass Lens
  const camLens = makePixelCanvas(16, 16, (ctx) => {
    ctx.fillStyle = '#141b26';
    ctx.fillRect(0, 0, 16, 16);
    ctx.fillStyle = '#2563eb';
    ctx.fillRect(2, 2, 12, 12);
    ctx.fillStyle = '#172554';
    ctx.fillRect(4, 4, 8, 8);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(3, 3, 4, 4);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(4, 4, 2, 2);
    ctx.fillStyle = '#ff6b2b';
    ctx.fillRect(10, 10, 2, 2);
  });

  // 8. Digital VTX Aluminum Heatsink
  const vtxHeatSink = makePixelCanvas(16, 16, (ctx) => {
    ctx.fillStyle = '#64748b';
    ctx.fillRect(0, 0, 16, 16);
    for (let x = 0; x < 16; x += 2) {
      ctx.fillStyle = x % 4 === 0 ? '#cbd5e1' : '#334155';
      ctx.fillRect(x, 0, 1, 16);
    }
  });

  // 9. Rich 64x64 Hi-Bit Sunlit Meadow Turf (mowed bands, clover tufts, wildflowers & pebbles!)
  const groundField = makePixelCanvas(
    64,
    64,
    (ctx) => {
      ctx.fillStyle = '#4c8e43';
      ctx.fillRect(0, 0, 64, 64);

      // Subtle mowed turf strips for strong FPV speed optical-flow
      ctx.fillStyle = '#589f4e';
      ctx.fillRect(0, 0, 32, 32);
      ctx.fillRect(32, 32, 32, 32);

      // Detailed pixel grass blades & clover tufts
      const shades = ['#69b45d', '#3b7335', '#76c468', '#44823c'];
      for (let i = 0; i < 240; i++) {
        const gx = (i * 29 + (i % 7) * 5) % 63;
        const gy = (i * 47 + (i % 5) * 3) % 63;
        ctx.fillStyle = shades[i % shades.length];
        ctx.fillRect(gx, gy, 1 + (i % 2), 1 + ((i + 1) % 2));
      }
      // Tiny sunlit pixel wildflowers & warm dirt pebbles
      const accents = ['#facc15', '#f8fafc', '#fb923c', '#8f7e62'];
      for (let i = 0; i < 14; i++) {
        ctx.fillStyle = accents[i % accents.length];
        ctx.fillRect((i * 41 + 7) % 62, (i * 23 + 11) % 62, 1, 1);
      }
      // Faint crisp turf grid seam
      ctx.fillStyle = 'rgba(130, 205, 118, 0.35)';
      ctx.fillRect(0, 0, 64, 1);
      ctx.fillRect(0, 0, 1, 64);
    },
    72,
    72,
    true
  );

  // 10. Detailed Workshop Cutting-Mat Launchpad
  const launchpad = makePixelCanvas(64, 64, (ctx) => {
    ctx.fillStyle = '#263040';
    ctx.fillRect(0, 0, 64, 64);
    for (let i = 0; i < 64; i += 8) {
      ctx.fillStyle = (i / 8) % 2 === 0 ? '#ffd54f' : '#181e29';
      ctx.fillRect(i, 0, 8, 4);
      ctx.fillRect(i, 60, 8, 4);
      ctx.fillRect(0, i, 4, 8);
      ctx.fillRect(60, i, 4, 8);
    }
    ctx.fillStyle = '#3f4d63';
    for (let g = 8; g < 60; g += 8) {
      ctx.fillRect(g, 4, 1, 56);
      ctx.fillRect(4, g, 56, 1);
    }
    ctx.fillStyle = '#ff6b2b';
    ctx.fillRect(20, 16, 5, 32);
    ctx.fillRect(39, 16, 5, 32);
    ctx.fillRect(25, 29, 14, 6);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(10, 10, 4, 4);
    ctx.fillRect(50, 10, 4, 4);
    ctx.fillRect(10, 50, 4, 4);
    ctx.fillRect(50, 50, 4, 4);
  });

  // 11. High-Vis FPV Race Gate Stripes
  const gateStripe = makePixelCanvas(
    32,
    32,
    (ctx) => {
      ctx.fillStyle = '#ff5a1f';
      ctx.fillRect(0, 0, 32, 32);
      ctx.fillStyle = '#f8f5ec';
      for (let y = 0; y < 32; y += 8) {
        ctx.fillRect(0, y, 16, 4);
        ctx.fillRect(16, y + 4, 16, 4);
      }
      ctx.fillStyle = '#1e2430';
      ctx.fillRect(0, 0, 2, 32);
      ctx.fillRect(30, 0, 2, 32);
    },
    1,
    4,
    true
  );

  // 12. High-Detail Voxel Tree Bark & Sunlit Oak / Pine Foliage
  const bark = makePixelCanvas(
    32,
    32,
    (ctx) => {
      ctx.fillStyle = '#704d36';
      ctx.fillRect(0, 0, 32, 32);
      for (let x = 0; x < 32; x += 4) {
        ctx.fillStyle = x % 8 === 0 ? '#543724' : '#855c42';
        ctx.fillRect(x, 0, 2, 32);
      }
      ctx.fillStyle = '#40291a';
      for (let i = 0; i < 24; i++) {
        ctx.fillRect((i * 11) % 30, (i * 17) % 30, 1, 4);
      }
    },
    1,
    2,
    true
  );

  const foliage = makePixelCanvas(
    32,
    32,
    (ctx) => {
      ctx.fillStyle = '#3b8240';
      ctx.fillRect(0, 0, 32, 32);
      const leafColors = ['#56ae5c', '#2a632f', '#72c976', '#46944b'];
      for (let y = 0; y < 32; y += 2) {
        for (let x = 0; x < 32; x += 2) {
          ctx.fillStyle = leafColors[(x * 7 + y * 13) % leafColors.length];
          ctx.fillRect(x, y, 2, 2);
        }
      }
    },
    2,
    2,
    true
  );

  const pineFoliage = makePixelCanvas(
    32,
    32,
    (ctx) => {
      ctx.fillStyle = '#255c3d';
      ctx.fillRect(0, 0, 32, 32);
      const shades = ['#347851', '#1c472f', '#428f63', '#2a6644'];
      for (let y = 0; y < 32; y += 2) {
        for (let x = 0; x < 32; x += 2) {
          ctx.fillStyle = shades[(x * 5 + y * 11) % shades.length];
          ctx.fillRect(x, y, 2, 2);
        }
      }
    },
    2,
    2,
    true
  );

  // 13. Detailed Hi-Bit Industrial Dive Tower Concrete & Lit Pixel Windows
  const towerWall = makePixelCanvas(
    64,
    64,
    (ctx) => {
      ctx.fillStyle = '#c4cfdd';
      ctx.fillRect(0, 0, 64, 64);
      // Concrete floor slab bands & vertical seam lines
      ctx.fillStyle = '#9aa8ba';
      ctx.fillRect(0, 0, 64, 3);
      ctx.fillRect(0, 32, 64, 3);
      ctx.fillRect(31, 0, 2, 64);
      // Subtle concrete grain
      for (let i = 0; i < 60; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#b2bfd0' : '#d5dfeb';
        ctx.fillRect((i * 19) % 62, (i * 29) % 62, 2, 2);
      }
      // 4 Crisp Detailed Pixel Windows with frames, blinds & warm/cyan interior glow!
      const wins = [
        [6, 7, '#38bdf8', '#7dd3fc'],
        [38, 7, '#fbbf24', '#fef08a'],
        [6, 39, '#1e3a5f', '#38bdf8'],
        [38, 39, '#38bdf8', '#e0f2fe'],
      ];
      for (const [wx, wy, base, shine] of wins as [number, number, string, string][]) {
        ctx.fillStyle = '#283345';
        ctx.fillRect(wx, wy, 18, 18);
        ctx.fillStyle = base;
        ctx.fillRect(wx + 2, wy + 2, 14, 14);
        ctx.fillStyle = shine;
        ctx.fillRect(wx + 3, wy + 3, 5, 5);
        ctx.fillStyle = '#283345';
        ctx.fillRect(wx + 8, wy + 2, 2, 14);
        ctx.fillRect(wx + 2, wy + 9, 14, 2);
      }
    },
    2,
    6,
    true
  );

  // 14. Modern Urban Skyscraper Glass Curtain Wall (64x64 Hi-Bit!)
  const skyscraperGlass = makePixelCanvas(
    64,
    64,
    (ctx) => {
      ctx.fillStyle = '#1e324a';
      ctx.fillRect(0, 0, 64, 64);
      for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 4; col++) {
          const x = 2 + col * 16;
          const y = 2 + row * 16;
          const lit = (row * 5 + col * 3) % 4;
          ctx.fillStyle =
            lit === 0 ? '#38bdf8' : lit === 1 ? '#fde047' : lit === 2 ? '#2563eb' : '#1e40af';
          ctx.fillRect(x, y, 12, 11);
          // Diagonal glass sky reflection highlight
          ctx.fillStyle = 'rgba(255,255,255,0.45)';
          ctx.fillRect(x + 1, y + 1, 4, 2);
          ctx.fillRect(x + 1, y + 3, 2, 2);
        }
        // Horizontal spandrel steel ledge
        ctx.fillStyle = '#64748b';
        ctx.fillRect(0, row * 16, 64, 2);
      }
    },
    2,
    5,
    true
  );

  // 15. Hi-Bit Speckled Asphalt Road Surface
  const asphaltRoad = makePixelCanvas(
    64,
    64,
    (ctx) => {
      ctx.fillStyle = '#343d4c';
      ctx.fillRect(0, 0, 64, 64);
      const grains = ['#2b3340', '#414c5e', '#4c586c', '#262d38'];
      for (let i = 0; i < 320; i++) {
        ctx.fillStyle = grains[i % grains.length];
        ctx.fillRect((i * 17) % 63, (i * 31) % 63, 2, 1);
      }
      // Subtle dark tire tracks
      ctx.fillStyle = 'rgba(18, 22, 28, 0.38)';
      ctx.fillRect(14, 0, 6, 64);
      ctx.fillRect(44, 0, 6, 64);
    },
    4,
    18,
    true
  );

  // 16. Weathered Industrial Concrete Slabs (Bando Factory, Viaduct, Dam!)
  const concreteBando = makePixelCanvas(
    64,
    64,
    (ctx) => {
      ctx.fillStyle = '#aeb9c9';
      ctx.fillRect(0, 0, 64, 64);
      ctx.fillStyle = '#8b97aa';
      ctx.fillRect(0, 31, 64, 2);
      ctx.fillRect(31, 0, 2, 64);
      // Formwork tie-holes & weathering streaks
      for (let i = 0; i < 120; i++) {
        ctx.fillStyle = i % 3 === 0 ? '#9aa6b8' : i % 3 === 1 ? '#c2ccd9' : '#7b8799';
        ctx.fillRect((i * 23) % 62, (i * 37) % 62, 2, 2);
      }
      // Rust stain under seam
      ctx.fillStyle = '#9c6848';
      ctx.fillRect(12, 33, 2, 9);
      ctx.fillRect(48, 33, 2, 7);
      // Rivet tie holes
      ctx.fillStyle = '#475569';
      for (const [rx, ry] of [
        [8, 8],
        [24, 8],
        [40, 8],
        [56, 8],
        [8, 40],
        [24, 40],
        [40, 40],
        [56, 40],
      ]) {
        ctx.fillRect(rx, ry, 2, 2);
      }
    },
    3,
    3,
    true
  );

  // 17. Colorful 8-Bit FPV Bando Graffiti Mural Wall!
  const bandoGraffiti = makePixelCanvas(
    64,
    64,
    (ctx) => {
      ctx.fillStyle = '#9eaab9';
      ctx.fillRect(0, 0, 64, 64);
      ctx.fillStyle = '#7e8b9c';
      ctx.fillRect(0, 31, 64, 2);
      // Bold pixel street-art throw-up shapes!
      ctx.fillStyle = '#181c24';
      ctx.fillRect(5, 16, 54, 30);
      ctx.fillStyle = '#ff5e24';
      ctx.fillRect(7, 18, 16, 26);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(24, 18, 16, 26);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(41, 18, 16, 26);
      // Pixel lightning & drip highlights
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(10, 22, 6, 4);
      ctx.fillRect(27, 22, 8, 4);
      ctx.fillRect(44, 22, 6, 4);
      ctx.fillStyle = '#ec4899';
      ctx.fillRect(12, 34, 40, 6);
      // Spray drips
      ctx.fillStyle = '#ff5e24';
      ctx.fillRect(11, 46, 2, 9);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(32, 46, 2, 11);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(49, 46, 2, 7);
    },
    2,
    1,
    true
  );

  // 18. Crisp Red/Terracotta Industrial Brick Masonry
  const brickFactory = makePixelCanvas(
    64,
    64,
    (ctx) => {
      ctx.fillStyle = '#80756b'; // Mortar
      ctx.fillRect(0, 0, 64, 64);
      const brickTones = ['#a84735', '#943c2c', '#bd533d', '#873526'];
      for (let row = 0; row < 8; row++) {
        const offset = (row % 2) * 8;
        for (let col = -1; col < 5; col++) {
          ctx.fillStyle = brickTones[(row * 3 + col + 8) % brickTones.length];
          ctx.fillRect(col * 16 + offset + 1, row * 8 + 1, 14, 6);
          ctx.fillStyle = 'rgba(255,220,190,0.18)';
          ctx.fillRect(col * 16 + offset + 1, row * 8 + 1, 14, 1);
        }
      }
    },
    3,
    3,
    true
  );

  // 19. Corrugated Shipping Container Ribs (grayscale base tinted per container color!)
  const containerRib = makePixelCanvas(
    32,
    32,
    (ctx) => {
      ctx.fillStyle = '#d8e0ea';
      ctx.fillRect(0, 0, 32, 32);
      for (let x = 0; x < 32; x += 4) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(x, 2, 1, 28);
        ctx.fillStyle = '#9aa6b5';
        ctx.fillRect(x + 2, 2, 2, 28);
      }
      // Top/bottom steel rails
      ctx.fillStyle = '#8b97a6';
      ctx.fillRect(0, 0, 32, 3);
      ctx.fillRect(0, 29, 32, 3);
      // White shipping stencil patch
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(20, 7, 9, 4);
    },
    3,
    1,
    true
  );

  // 20. Diagonal Industrial Black & Gold Hazard Stripes
  const hazardStripe = makePixelCanvas(
    32,
    32,
    (ctx) => {
      ctx.fillStyle = '#facc15';
      ctx.fillRect(0, 0, 32, 32);
      ctx.fillStyle = '#1a1f29';
      for (let y = 0; y < 32; y++) {
        for (let x = 0; x < 32; x++) {
          if (((x + y) >> 3) % 2 === 0) {
            ctx.fillRect(x, y, 1, 1);
          }
        }
      }
    },
    4,
    1,
    true
  );

  // 21. Stratified Canyon Cliff Rock
  const cliffRock = makePixelCanvas(
    64,
    64,
    (ctx) => {
      const bands = ['#8f7358', '#7a6048', '#a18264', '#6b533e', '#96785d'];
      for (let y = 0; y < 64; y += 4) {
        ctx.fillStyle = bands[(y / 4) % bands.length];
        ctx.fillRect(0, y, 64, 4);
      }
      for (let i = 0; i < 160; i++) {
        ctx.fillStyle = i % 3 === 0 ? '#594432' : i % 3 === 1 ? '#b39577' : '#588547';
        ctx.fillRect((i * 29) % 62, (i * 19) % 62, 2 + (i % 3), 2);
      }
    },
    3,
    2,
    true
  );

  // 22. Animated Flowing Turquoise Pixel Water (UV scrolled in updateWorld!)
  const waterCanal = makePixelCanvas(
    64,
    64,
    (ctx) => {
      ctx.fillStyle = '#0ea5c6';
      ctx.fillRect(0, 0, 64, 64);
      const ripples = ['#22c7e5', '#0888a8', '#67e8f9', '#e0f2fe'];
      for (let i = 0; i < 85; i++) {
        ctx.fillStyle = ripples[i % ripples.length];
        const rx = (i * 23) % 58;
        const ry = (i * 37) % 62;
        ctx.fillRect(rx, ry, i % 4 === 3 ? 6 : 4, 2);
      }
    },
    3,
    18,
    true
  );

  // 23. Animated Cascading Vertical Dam Waterfall (UV scrolled in updateWorld!)
  const waterfallPixel = makePixelCanvas(
    32,
    64,
    (ctx) => {
      ctx.fillStyle = '#1ecbe6';
      ctx.fillRect(0, 0, 32, 64);
      for (let x = 0; x < 32; x += 2) {
        ctx.fillStyle = x % 4 === 0 ? '#7dd3fc' : '#0ea5c6';
        ctx.fillRect(x, 0, 2, 64);
      }
      for (let i = 0; i < 42; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#ffffff' : '#bae6fd';
        ctx.fillRect((i * 13) % 30, (i * 19) % 58, 2, 6 + (i % 5));
      }
    },
    1,
    3,
    true
  );

  // 24. Riveted Steel Lattice / Girder Truss
  const steelTruss = makePixelCanvas(
    32,
    32,
    (ctx) => {
      ctx.fillStyle = '#334155';
      ctx.fillRect(0, 0, 32, 32);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(3, 3, 26, 26);
      ctx.fillStyle = '#64748b';
      for (let i = 0; i < 32; i++) {
        ctx.fillRect(i, i, 2, 2);
        ctx.fillRect(30 - i, i, 2, 2);
      }
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(0, 0, 32, 2);
      ctx.fillRect(0, 30, 32, 2);
    },
    6,
    1,
    true
  );

  // 25. Corrugated Industrial Metal Roof
  const roofMetal = makePixelCanvas(
    32,
    32,
    (ctx) => {
      ctx.fillStyle = '#6b7a8f';
      ctx.fillRect(0, 0, 32, 32);
      for (let x = 0; x < 32; x += 4) {
        ctx.fillStyle = '#8595ab';
        ctx.fillRect(x, 0, 2, 32);
        ctx.fillStyle = '#4e5b6e';
        ctx.fillRect(x + 2, 0, 1, 32);
      }
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(0, 15, 32, 1);
    },
    4,
    4,
    true
  );

  // 26. Vibrant 8-Bit Arcade Neon Billboard (`VXL-FPV`)
  const neonBillboard = makePixelCanvas(64, 32, (ctx) => {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, 64, 32);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.strokeRect(2, 2, 60, 28);
    // Bold geometric 8-bit logo stripes
    ctx.fillStyle = '#ff5e24';
    ctx.fillRect(6, 7, 14, 18);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(23, 7, 34, 8);
    ctx.fillStyle = '#38d399';
    ctx.fillRect(23, 18, 22, 7);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(48, 18, 9, 7);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(10, 11, 6, 10);
  });

  // 27. Dimensional Portal Overhead Sign -> APEX CIRCUIT
  const portalSignApex = makePixelCanvas(128, 32, (ctx) => {
    ctx.fillStyle = '#090d1a';
    ctx.fillRect(0, 0, 128, 32);
    ctx.strokeStyle = '#a855f7';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, 126, 30);
    ctx.strokeStyle = '#38bdf8';
    ctx.strokeRect(4, 4, 120, 24);
    // Decorative speed chevrons left & right
    ctx.fillStyle = '#38d399';
    for (let i = 0; i < 3; i++) {
      ctx.fillRect(8 + i * 5, 11, 3, 10);
      ctx.fillRect(117 - i * 5, 11, 3, 10);
    }
    ctx.fillStyle = '#facc15';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('CIRCUITO APEX', 64, 12);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 8px monospace';
    ctx.fillText('>> PORTAL 24 GATES >>', 64, 22);
  });

  // 28. Dimensional Return Portal Overhead Sign -> MEGAPARK
  const portalSignMegapark = makePixelCanvas(128, 32, (ctx) => {
    ctx.fillStyle = '#091418';
    ctx.fillRect(0, 0, 128, 32);
    ctx.strokeStyle = '#38d399';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, 126, 30);
    ctx.strokeStyle = '#38bdf8';
    ctx.strokeRect(4, 4, 120, 24);
    ctx.fillStyle = '#38d399';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('MEGAPARK HUB', 64, 12);
    ctx.fillStyle = '#facc15';
    ctx.font = 'bold 8px monospace';
    ctx.fillText('<< PORTAL RETORNO <<', 64, 22);
  });

  // 29. Crisp Checkered Race Flag Banner / Start-Finish Curbing
  const raceChecker = makePixelCanvas(
    32,
    32,
    (ctx) => {
      for (let y = 0; y < 4; y++) {
        for (let x = 0; x < 4; x++) {
          ctx.fillStyle = (x + y) % 2 === 0 ? '#f8fafc' : '#111827';
          ctx.fillRect(x * 8, y * 8, 8, 8);
        }
      }
      ctx.fillStyle = '#ff5a1f';
      ctx.fillRect(0, 0, 32, 2);
      ctx.fillRect(0, 30, 32, 2);
    },
    6,
    1,
    true
  );

  // 30. Stratified Warm Terracotta / Red-Sandstone Grand Canyon Cliff Rock
  const sandstoneCliff = makePixelCanvas(
    64,
    64,
    (ctx) => {
      const strata = ['#b85d3b', '#9e4a2d', '#d17849', '#873d25', '#c76c3e', '#a85332', '#d98a55', '#7c3620'];
      for (let y = 0; y < 64; y += 4) {
        ctx.fillStyle = strata[(y / 4) % strata.length];
        ctx.fillRect(0, y, 64, 4);
      }
      // Subtle vertical canyon erosion fissures & pixel rock highlights
      for (let i = 0; i < 180; i++) {
        ctx.fillStyle = i % 3 === 0 ? '#6e2d1a' : i % 3 === 1 ? '#e6a167' : '#8f4025';
        ctx.fillRect((i * 31) % 62, (i * 19) % 62, 2 + (i % 3), 2);
      }
      ctx.fillStyle = 'rgba(42, 18, 12, 0.35)';
      ctx.fillRect(14, 0, 2, 64);
      ctx.fillRect(46, 0, 2, 64);
    },
    3,
    2,
    true
  );

  // 31. Ancient Sky-Island Mossy Carved Temple Stone
  const templeStone = makePixelCanvas(
    64,
    64,
    (ctx) => {
      ctx.fillStyle = '#9aa8b8';
      ctx.fillRect(0, 0, 64, 64);
      const tones = ['#aebbc9', '#8a99aa', '#bcc8d6', '#7c8b9c'];
      for (let r = 0; r < 4; r++) {
        const off = (r % 2) * 16;
        for (let c = -1; c < 3; c++) {
          ctx.fillStyle = tones[(r * 3 + c + 8) % tones.length];
          ctx.fillRect(c * 32 + off + 1, r * 16 + 1, 30, 14);
        }
      }
      // Carved golden rune band & emerald moss pixels
      ctx.fillStyle = '#38d399';
      for (let i = 0; i < 24; i++) {
        ctx.fillRect((i * 17) % 60, (i * 7) % 10, 3, 2);
      }
      ctx.fillStyle = '#facc15';
      ctx.fillRect(0, 30, 64, 3);
      ctx.fillStyle = '#38bdf8';
      for (let x = 4; x < 64; x += 12) ctx.fillRect(x, 30, 4, 3);
    },
    2,
    2,
    true
  );

  // 32. Futuristic Illuminated Cyber-Circuit Sky Deck Tiles
  const cyberTrack = makePixelCanvas(
    64,
    64,
    (ctx) => {
      ctx.fillStyle = '#1d2536';
      ctx.fillRect(0, 0, 64, 64);
      ctx.fillStyle = '#283349';
      ctx.fillRect(2, 2, 60, 60);
      ctx.fillStyle = '#141a26';
      ctx.fillRect(30, 0, 4, 64);
      ctx.fillRect(0, 30, 64, 4);
      // Glowing cyan micro-circuit trim
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(0, 0, 64, 2);
      ctx.fillRect(0, 62, 64, 2);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(28, 12, 8, 4);
      ctx.fillRect(28, 48, 8, 4);
    },
    4,
    14,
    true
  );

  // 33. Apex Grand Prix Neon Sponsor Billboard
  const sponsorBanner = makePixelCanvas(128, 32, (ctx) => {
    ctx.fillStyle = '#101524';
    ctx.fillRect(0, 0, 128, 32);
    ctx.fillStyle = '#ff5a1f';
    ctx.fillRect(0, 0, 128, 4);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, 28, 128, 4);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(8, 8, 16, 16);
    ctx.fillStyle = '#101524';
    ctx.fillRect(12, 12, 8, 8);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 11px monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('APEX GP // 6S', 30, 16);
  });

  return {
    carbon,
    escPcb,
    fcPcb,
    lipoTop,
    lipoSide,
    copperCoil,
    motorBell,
    camLens,
    vtxHeatSink,
    groundField,
    launchpad,
    gateStripe,
    bark,
    foliage,
    pineFoliage,
    towerWall,
    skyscraperGlass,
    asphaltRoad,
    concreteBando,
    bandoGraffiti,
    brickFactory,
    containerRib,
    hazardStripe,
    cliffRock,
    waterCanal,
    waterfallPixel,
    steelTruss,
    roofMetal,
    neonBillboard,
    portalSignApex,
    portalSignMegapark,
    raceChecker,
    sandstoneCliff,
    templeStone,
    cyberTrack,
    sponsorBanner,
  };
}
