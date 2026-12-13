(function __engine() {
    'use strict';

    const canvas = document.getElementById('stage');
    const ctx = canvas.getContext('2d', { alpha: false });

    const EARTHLY_BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
    const BAGUA_SYMBOLS = ['☰', '☱', '☲', '☳', '☴', '☵', '☶', '☷'];
    const BAGUA_NAMES = ['乾', '兑', '离', '震', '巽', '坎', '艮', '坤'];
    const SOLAR_TERMS = ['立春', '春分', '立夏', '夏至', '立秋', '秋分', '立冬', '冬至'];
    const SEAL_GLYPHS = ['道', '乾', '坤', '悟', '澜', '霄', '墨', '静', '玄', '曜', '衡', '清'];
    const MANSION_NAMES = ['角', '亢', '氐', '房', '心', '尾', '箕', '斗', '牛', '女', '虚', '危', '室', '壁', '奎', '娄', '胃', '昴', '毕', '觜', '参', '井', '鬼', '柳', '星', '张', '翼', '轸'];

    const POEMS = [
      ['醉后不知天在水', '满船清梦压星河'],
      ['星垂平野阔', '月涌大江流'],
      ['落霞与孤鹜齐飞', '秋水共长天一色'],
      ['天接云涛连晓雾', '星河欲转千帆舞'],
      ['十步杀一人', '千里不留行'],
      ['一蓑烟雨任平生', '也无风雨也无晴'],
      ['明月松间照', '清泉石上流'],
      ['大鹏一日同风起', '扶摇直上九万里']
    ];

    const REALMS = {
      celestial: {
        index: 0, title: '浑天卷', subtitle: '玄夜星宿 · 斗转参横', isLight: false,
        sky: ['#03060c', '#091524', '#132e3c', '#183f49'],
        nebulaA: 'rgba(62, 178, 156, 0.16)', nebulaB: 'rgba(228, 188, 108, 0.13)',
        moonColor: '#f8e9c8', moonGlow: 'rgba(240, 208, 138, 0.40)',
        ringPrimary: [236, 198, 118], ringSecondary: [78, 204, 180], ringAccent: [218, 68, 56],
        coreGlow: 'rgba(238, 202, 122, 0.56)', trailColor: [242, 206, 128], trailGlow: [74, 200, 176],
        riverTop: 'rgba(14, 38, 46, 0.92)', riverBottom: '#040910', riverShimmer: [236, 198, 118],
        mountains: [
          { fillTop: '#163c48', fillBot: '#091822', top: 'rgba(130, 218, 200, 0.30)', ridge: 'rgba(130, 218, 200, 0.12)', mist: 'rgba(28, 78, 88, 0.42)' },
          { fillTop: '#144449', fillBot: '#081b22', top: 'rgba(134, 224, 202, 0.44)', ridge: 'rgba(228, 192, 116, 0.16)', mist: 'rgba(42, 112, 108, 0.34)' },
          { fillTop: '#123338', fillBot: '#061218', top: 'rgba(232, 192, 114, 0.58)', ridge: 'rgba(232, 192, 114, 0.22)', mist: 'rgba(22, 58, 66, 0.36)' },
          { fillTop: '#0b1a20', fillBot: '#04090e', top: 'rgba(244, 206, 126, 0.78)', ridge: 'rgba(244, 206, 126, 0.26)', mist: 'rgba(6, 14, 22, 0.46)' }
        ],
        pavilionFill: '#04090f', lanternColor: '#ff9c46', ambientMode: 'lanterns', starAlpha: 0.94, spinBoost: 1.0
      },
      verdant: {
        index: 1, title: '青绿卷', subtitle: '千里江山 · 石青石绿', isLight: true,
        sky: ['#f2e8d4', '#e9dabf', '#d9d1bc', '#c5d0bc'],
        nebulaA: 'rgba(38, 138, 122, 0.14)', nebulaB: 'rgba(196, 144, 58, 0.16)',
        moonColor: '#cf4836', moonGlow: 'rgba(207, 72, 54, 0.24)',
        ringPrimary: [148, 102, 34], ringSecondary: [24, 118, 104], ringAccent: [188, 42, 34],
        coreGlow: 'rgba(182, 130, 48, 0.30)', trailColor: [24, 34, 32], trailGlow: [32, 132, 114],
        riverTop: 'rgba(176, 194, 178, 0.88)', riverBottom: '#8fa99e', riverShimmer: [232, 194, 110],
        mountains: [
          { fillTop: '#7ea39b', fillBot: '#c8ccb9', top: 'rgba(250, 242, 224, 0.65)', ridge: 'rgba(250, 242, 224, 0.22)', mist: 'rgba(242, 234, 214, 0.70)' },
          { fillTop: '#337b73', fillBot: '#8ea898', top: 'rgba(206, 166, 86, 0.72)', ridge: 'rgba(232, 206, 140, 0.24)', mist: 'rgba(238, 228, 206, 0.58)' },
          { fillTop: '#1f615c', fillBot: '#4c7a6e', top: 'rgba(218, 172, 82, 0.82)', ridge: 'rgba(236, 198, 114, 0.28)', mist: 'rgba(234, 224, 200, 0.50)' },
          { fillTop: '#173e3a', fillBot: '#21453e', top: 'rgba(228, 184, 92, 0.90)', ridge: 'rgba(240, 204, 118, 0.30)', mist: 'rgba(232, 220, 196, 0.36)' }
        ],
        pavilionFill: '#142926', lanternColor: '#d9452e', ambientMode: 'leaves', starAlpha: 0.16, spinBoost: 0.72
      },
      crimson: {
        index: 2, title: '长安夜', subtitle: '上元灯火 · 火树银花', isLight: false,
        sky: ['#100307', '#23080f', '#3d1118', '#521b1c'],
        nebulaA: 'rgba(234, 88, 58, 0.19)', nebulaB: 'rgba(248, 196, 102, 0.16)',
        moonColor: '#ffe4ac', moonGlow: 'rgba(250, 188, 94, 0.48)',
        ringPrimary: [250, 202, 110], ringSecondary: [238, 96, 70], ringAccent: [255, 228, 152],
        coreGlow: 'rgba(250, 188, 92, 0.58)', trailColor: [252, 204, 114], trailGlow: [232, 74, 52],
        riverTop: 'rgba(54, 16, 20, 0.90)', riverBottom: '#100306', riverShimmer: [255, 194, 96],
        mountains: [
          { fillTop: '#42141c', fillBot: '#1d070c', top: 'rgba(248, 156, 98, 0.34)', ridge: 'rgba(248, 156, 98, 0.14)', mist: 'rgba(98, 28, 32, 0.42)' },
          { fillTop: '#361016', fillBot: '#170509', top: 'rgba(250, 186, 104, 0.46)', ridge: 'rgba(250, 186, 104, 0.18)', mist: 'rgba(124, 38, 34, 0.34)' },
          { fillTop: '#260a10', fillBot: '#110307', top: 'rgba(252, 204, 116, 0.62)', ridge: 'rgba(252, 204, 116, 0.24)', mist: 'rgba(76, 18, 22, 0.36)' },
          { fillTop: '#160509', fillBot: '#090204', top: 'rgba(255, 218, 134, 0.84)', ridge: 'rgba(255, 218, 134, 0.28)', mist: 'rgba(24, 6, 9, 0.46)' }
        ],
        pavilionFill: '#0b0205', lanternColor: '#ffae48', ambientMode: 'petals', starAlpha: 0.78, spinBoost: 1.05
      },
      swords: {
        index: 3, title: '太虚阵', subtitle: '青冥御剑 · 万法归宗', isLight: false,
        sky: ['#02060b', '#051520', '#0b2935', '#103943'],
        nebulaA: 'rgba(58, 222, 200, 0.20)', nebulaB: 'rgba(136, 244, 228, 0.12)',
        moonColor: '#defcf7', moonGlow: 'rgba(106, 240, 218, 0.38)',
        ringPrimary: [128, 244, 224], ringSecondary: [238, 210, 140], ringAccent: [228, 74, 64],
        coreGlow: 'rgba(106, 242, 222, 0.58)', trailColor: [142, 250, 232], trailGlow: [238, 210, 140],
        riverTop: 'rgba(10, 40, 50, 0.90)', riverBottom: '#02070c', riverShimmer: [128, 244, 224],
        mountains: [
          { fillTop: '#113442', fillBot: '#06151e', top: 'rgba(110, 236, 220, 0.38)', ridge: 'rgba(110, 236, 220, 0.16)', mist: 'rgba(18, 76, 90, 0.40)' },
          { fillTop: '#0d2b38', fillBot: '#05111a', top: 'rgba(128, 246, 228, 0.50)', ridge: 'rgba(128, 246, 228, 0.20)', mist: 'rgba(26, 102, 114, 0.34)' },
          { fillTop: '#09202b', fillBot: '#040d14', top: 'rgba(164, 252, 238, 0.64)', ridge: 'rgba(238, 212, 144, 0.22)', mist: 'rgba(14, 60, 72, 0.36)' },
          { fillTop: '#06131a', fillBot: '#02070b', top: 'rgba(238, 218, 154, 0.80)', ridge: 'rgba(128, 244, 224, 0.26)', mist: 'rgba(4, 14, 20, 0.46)' }
        ],
        pavilionFill: '#02070c', lanternColor: '#6af5df', ambientMode: 'swords', starAlpha: 0.96, spinBoost: 1.48
      }
    };

    let W = window.innerWidth, H = window.innerHeight, DPR = Math.min(window.devicePixelRatio || 1, 2);
    let currentRealmKey = 'celestial', realm = REALMS[currentRealmKey], poemIdx = 0;
    let time = 0, lastTs = performance.now();

    const sphere = { yaw: 0.42, pitch: 0.32, velYaw: 0.0026, velPitch: 0, pulse: 0, revealScale: 0.72 };
    const pointer = { x: W * 0.5, y: H * 0.43, nx: 0, ny: 0, smoothNx: 0, smoothNy: 0, down: false, downTime: 0, downX: 0, downY: 0, dragging: false, charging: false, chargePower: 0, lastX: W * 0.5, lastY: H * 0.43, active: false };

    let stars = [], constellations = [], lanterns = [], petals = [], cranes = [], flyingSwords = [], auspiciousClouds = [];
    let trail = [], sparks = [], ripples = [], runes = [], mountainLayers = [], screenFlash = 0;

    function mulberry32(seed) {
      let a = seed >>> 0;
      return function () {
        a |= 0; a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }

    function buildMountainLayer(spec) {
      const r = mulberry32(spec.seed);
      const peaks = [];
      for (let k = 0; k < spec.peakCount; k++) {
        const center = (k + 0.2 + r() * 0.6) / spec.peakCount;
        const valleyMask = 1 - 0.62 * Math.exp(-Math.pow((center - 0.5) / 0.20, 2));
        peaks.push({ center, height: (0.045 + r() * spec.amp) * valleyMask, width: 0.035 + r() * 0.062, skew: (r() - 0.5) * 0.35 });
      }
      if (spec.idx === 2) peaks.push({ center: 0.145, height: 0.145, width: 0.052, skew: 0.08 });
      if (spec.idx === 3) peaks.push({ center: 0.815, height: 0.135, width: 0.062, skew: -0.1 });

      const samples = 132, pts = [];
      for (let i = 0; i <= samples; i++) {
        const u = i / samples;
        let hSum = 0;
        for (let k = 0; k < peaks.length; k++) {
          const pk = peaks[k], d = u - pk.center;
          const w = d < 0 ? pk.width * (1 - pk.skew) : pk.width * (1 + pk.skew);
          const val = pk.height * Math.exp(-Math.pow(Math.abs(d) / w, 1.68));
          if (val > hSum) hSum = val * 0.82 + hSum * 0.30;
          else hSum += val * 0.24;
        }
        const crag = Math.sin(u * 47 + spec.seed) * 0.0045 + Math.sin(u * 103 + spec.seed * 2) * 0.0022;
        pts.push({ u, yNorm: spec.baseH - hSum + crag });
      }
      const crests = [];
      for (let i = 4; i < samples - 4; i++) {
        if (pts[i].yNorm < pts[i - 1].yNorm && pts[i].yNorm <= pts[i + 1].yNorm && pts[i].yNorm < pts[i - 3].yNorm - 0.004 && pts[i].yNorm < pts[i + 3].yNorm - 0.004) {
          crests.push({ u: pts[i].u, yNorm: pts[i].yNorm, lean: (r() - 0.5) * 0.045, drop: 0.06 + r() * 0.065 });
        }
      }
      return { ...spec, pts, crests };
    }

    function buildScene() {
      const rand = mulberry32(20261214);
      stars = [];
      for (let i = 0; i < 210; i++) stars.push({ x: rand(), y: rand() * 0.72, r: 0.5 + rand() * 1.7, phase: rand() * 6.283, speed: 0.8 + rand() * 2.3, warm: rand() > 0.42 });

      constellations = [];
      [{ cx: 0.14, cy: 0.23, count: 7, startIdx: 0 }, { cx: 0.84, cy: 0.22, count: 7, startIdx: 7 }, { cx: 0.20, cy: 0.49, count: 7, startIdx: 14 }, { cx: 0.80, cy: 0.46, count: 7, startIdx: 21 }].forEach((a) => {
        const pts = []; let px = a.cx, py = a.cy;
        for (let i = 0; i < a.count; i++) { pts.push({ x: px, y: py, label: MANSION_NAMES[(a.startIdx + i) % MANSION_NAMES.length] }); px += (rand() - 0.48) * 0.048; py += (rand() - 0.5) * 0.056; }
        constellations.push(pts);
      });

      auspiciousClouds = [];
      for (let i = 0; i < 6; i++) auspiciousClouds.push({ x: rand() * W, y: H * (0.14 + rand() * 0.36), vx: (i % 2 === 0 ? 1 : -1) * (8 + rand() * 9), scale: 0.65 + rand() * 0.65, alpha: 0.10 + rand() * 0.12 });

      mountainLayers = [
        { idx: 0, baseH: 0.67, amp: 0.12, peakCount: 7, parallax: 10, seed: 109 },
        { idx: 1, baseH: 0.73, amp: 0.115, peakCount: 8, parallax: 20, seed: 223 },
        { idx: 2, baseH: 0.80, amp: 0.105, peakCount: 8, parallax: 32, seed: 347 },
        { idx: 3, baseH: 0.885, amp: 0.088, peakCount: 7, parallax: 46, seed: 461 }
      ].map(buildMountainLayer);

      lanterns = [];
      for (let i = 0; i < 36; i++) lanterns.push({ x: rand() * W, y: rand() * H, z: 0.35 + rand() * 0.92, vy: 14 + rand() * 24, swayPhase: rand() * 6.283, swayAmp: 0.4 + rand() * 0.9, flickerPhase: rand() * 6.283 });

      petals = [];
      for (let i = 0; i < 44; i++) petals.push({ x: rand() * W, y: rand() * H, vx: -28 - rand() * 34, vy: 18 + rand() * 28, size: 5 + rand() * 7, rot: rand() * 6.283, vrot: (rand() - 0.5) * 2.4, phase: rand() * 6.283 });

      cranes = [];
      for (let i = 0; i < 5; i++) cranes.push({ x: W * (0.08 + i * 0.055) + rand() * 50, y: H * (0.19 + (i % 3) * 0.055) + rand() * 20, vx: 28 + rand() * 12, scale: 0.62 + rand() * 0.42, wingPhase: i * 1.15 + rand() });

      flyingSwords = [];
      for (let i = 0; i < 28; i++) flyingSwords.push({ angle: (i / 28) * Math.PI * 2, orbitR: 135 + (i % 4) * 58 + rand() * 28, tiltX: (rand() - 0.5) * 1.15, tiltZ: (rand() - 0.5) * 0.85, speed: (0.52 + rand() * 0.62) * (i % 2 === 0 ? 1 : -1), x: W * 0.5, y: H * 0.42, z: 0, vx: 0, vy: 0, heading: 0, len: 30 + rand() * 18, history: [] });
    }

    function resize() {
      W = window.innerWidth; H = window.innerHeight; DPR = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * DPR); canvas.height = Math.round(H * DPR);
      canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }

    function rgbStr(arr, alpha) { return 'rgba(' + arr[0] + ',' + arr[1] + ',' + arr[2] + ',' + alpha + ')'; }
    function spawnRipple(x, y, maxR = 175, strong = false) { ripples.push({ x, y, r: 8, maxR, alpha: strong ? 0.96 : 0.76, strong, rot: Math.random() * 6.283 }); }
    function spawnRune(x, y, customGlyph) { runes.push({ x, y, glyph: customGlyph || SEAL_GLYPHS[Math.floor(Math.random() * SEAL_GLYPHS.length)], life: 0, maxLife: 1.8, scale: 0.78 + Math.random() * 0.32 }); }
    function spawnSparks(x, y, count = 24, speedScale = 1.0, burst = false) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const spd = (burst ? 110 + Math.random() * 290 : 35 + Math.random() * 130) * speedScale;
        const useSecondary = Math.random() > 0.58, useAccent = burst && Math.random() > 0.80;
        sparks.push({ x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - (burst ? 14 : 22), size: burst ? 1.8 + Math.random() * 3.0 : 1.1 + Math.random() * 2.2, life: 0, maxLife: burst ? 0.95 + Math.random() * 0.85 : 0.55 + Math.random() * 0.65, color: useAccent ? realm.ringAccent : useSecondary ? realm.ringSecondary : realm.ringPrimary, isSlash: burst && Math.random() > 0.52 });
      }
    }
    function triggerSupernova(x, y, power = 1) {
      const cx = x ?? W * 0.5, cy = y ?? H * 0.41;
      spawnRipple(cx, cy, Math.max(W, H) * (0.42 + power * 0.24), true);
      spawnRipple(cx, cy, Math.max(W, H) * (0.24 + power * 0.16), false);
      spawnSparks(cx, cy, Math.round(58 + power * 44), 0.92 + power * 0.5, true);
      spawnRune(cx, cy);
      sphere.pulse = Math.min(1.4, sphere.pulse + 0.95);
      sphere.velYaw += 0.044 * (Math.random() > 0.5 ? 1 : -1);
      screenFlash = Math.min(0.38, 0.20 + power * 0.16);
      window.GuofengAudio.playBurst();
    }

    function project3D(x, y, z, cx, cy, fov) {
      const cosY = Math.cos(sphere.yaw), sinY = Math.sin(sphere.yaw);
      const x1 = x * cosY - z * sinY, z1 = x * sinY + z * cosY;
      const cosX = Math.cos(sphere.pitch), sinX = Math.sin(sphere.pitch);
      const y2 = y * cosX - z1 * sinX, z2 = y * sinX + z1 * cosX;
      const scale = fov / (fov + z2);
      return { sx: cx + x1 * scale, sy: cy + y2 * scale, z: z2, scale };
    }

    function ringPoint(radius, theta, rotX, rotY, rotZ) {
      let x = radius * Math.cos(theta), y = radius * Math.sin(theta), z = 0;
      if (rotX) { const c = Math.cos(rotX), s = Math.sin(rotX), ny = y * c - z * s, nz = y * s + z * c; y = ny; z = nz; }
      if (rotY) { const c = Math.cos(rotY), s = Math.sin(rotY), nx = x * c + z * s, nz = -x * s + z * c; x = nx; z = nz; }
      if (rotZ) { const c = Math.cos(rotZ), s = Math.sin(rotZ), nx = x * c - y * s, ny = x * s + y * c; x = nx; y = ny; }
      return { x, y, z };
    }

    function drawRingHemisphere(cfg, isFront, cx, cy, fov) {
      const steps = cfg.steps || 96, baseColor = cfg.color, lineW = cfg.lineWidth || 1.5;
      ctx.lineCap = 'round';
      for (let i = 0; i < steps; i++) {
        const t0 = (i / steps) * Math.PI * 2 + cfg.spin, t1 = ((i + 1) / steps) * Math.PI * 2 + cfg.spin;
        const p0raw = ringPoint(cfg.radius, t0, cfg.rotX, cfg.rotY, cfg.rotZ);
        const p1raw = ringPoint(cfg.radius, t1, cfg.rotX, cfg.rotY, cfg.rotZ);
        const p0 = project3D(p0raw.x, p0raw.y, p0raw.z, cx, cy, fov);
        const p1 = project3D(p1raw.x, p1raw.y, p1raw.z, cx, cy, fov);
        const midZ = (p0.z + p1.z) * 0.5;
        if (isFront ? midZ > 0 : midZ <= 0) continue;
        if (cfg.dashed && i % 2 === 1) continue;
        const depthFactor = Math.max(0.18, Math.min(1, (fov - midZ) / (fov * 1.5)));
        const alpha = depthFactor * (isFront ? cfg.alpha : cfg.alpha * 0.40);
        const segW = lineW * ((p0.scale + p1.scale) * 0.5);
        if (isFront && !realm.isLight && cfg.bloom) {
          ctx.strokeStyle = rgbStr(baseColor, alpha * 0.24); ctx.lineWidth = segW * 3.6;
          ctx.beginPath(); ctx.moveTo(p0.sx, p0.sy); ctx.lineTo(p1.sx, p1.sy); ctx.stroke();
        }
        ctx.strokeStyle = rgbStr(baseColor, alpha); ctx.lineWidth = segW;
        ctx.beginPath(); ctx.moveTo(p0.sx, p0.sy); ctx.lineTo(p1.sx, p1.sy); ctx.stroke();
        if (cfg.ticks && i % cfg.ticks === 0) {
          const innerRaw = ringPoint(cfg.radius - (cfg.tickLen || 7), t0, cfg.rotX, cfg.rotY, cfg.rotZ);
          const inner = project3D(innerRaw.x, innerRaw.y, innerRaw.z, cx, cy, fov);
          ctx.strokeStyle = rgbStr(baseColor, alpha * 0.9); ctx.lineWidth = Math.max(0.8, lineW * 0.7 * p0.scale);
          ctx.beginPath(); ctx.moveTo(p0.sx, p0.sy); ctx.lineTo(inner.sx, inner.sy); ctx.stroke();
        }
      }
      if (cfg.glyphs && cfg.glyphs.length) {
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        const n = cfg.glyphs.length;
        for (let i = 0; i < n; i++) {
          const theta = (i / n) * Math.PI * 2 + cfg.spin;
          const raw = ringPoint(cfg.glyphRadius || cfg.radius, theta, cfg.rotX, cfg.rotY, cfg.rotZ);
          const pt = project3D(raw.x, raw.y, raw.z, cx, cy, fov);
          if (isFront ? pt.z > 0 : pt.z <= 0) continue;
          const depthFactor = Math.max(0.15, Math.min(1, (fov - pt.z) / (fov * 1.45)));
          const fontSize = Math.max(9, (cfg.glyphSize || 13) * pt.scale);
          ctx.font = '600 ' + fontSize.toFixed(1) + 'px "ZCOOL XiaoWei", "Noto Serif SC", "Songti SC", serif';
          ctx.fillStyle = rgbStr(cfg.glyphColor || baseColor, depthFactor * (isFront ? 0.96 : 0.30));
          ctx.fillText(cfg.glyphs[i], pt.sx, pt.sy);
        }
      }
      if (cfg.pearls) {
        cfg.pearls.forEach((pearl) => {
          const raw = ringPoint(cfg.radius, pearl.angle, cfg.rotX, cfg.rotY, cfg.rotZ);
          const pt = project3D(raw.x, raw.y, raw.z, cx, cy, fov);
          if (isFront ? pt.z > 0 : pt.z <= 0) return;
          const pr = pearl.r * pt.scale;
          const glow = ctx.createRadialGradient(pt.sx, pt.sy, 0, pt.sx, pt.sy, pr * 4.8);
          glow.addColorStop(0, rgbStr(pearl.color, isFront ? 0.98 : 0.45));
          glow.addColorStop(0.38, rgbStr(pearl.color, isFront ? 0.38 : 0.14));
          glow.addColorStop(1, rgbStr(pearl.color, 0));
          ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(pt.sx, pt.sy, pr * 4.8, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = rgbStr(pearl.color, isFront ? 1 : 0.55); ctx.beginPath(); ctx.arc(pt.sx, pt.sy, pr, 0, Math.PI * 2); ctx.fill();
        });
      }
    }

    function drawCelestialCore(cx, cy, baseR) {
      const coreR = baseR * (0.165 + sphere.pulse * 0.03);
      const pulseGlow = 1 + Math.sin(time * 2.2) * 0.08 + sphere.pulse * 0.42;
      const aura = ctx.createRadialGradient(cx, cy, coreR * 0.1, cx, cy, coreR * 4.6 * pulseGlow);
      aura.addColorStop(0, realm.coreGlow);
      aura.addColorStop(0.35, rgbStr(realm.ringSecondary, realm.isLight ? 0.14 : 0.20));
      aura.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = aura; ctx.beginPath(); ctx.arc(cx, cy, coreR * 4.6 * pulseGlow, 0, Math.PI * 2); ctx.fill();

      ctx.save(); ctx.translate(cx, cy); ctx.rotate(time * 0.42 + sphere.yaw * 0.6);
      ctx.strokeStyle = rgbStr(realm.ringPrimary, realm.isLight ? 0.72 : 0.92); ctx.lineWidth = 1.7;
      ctx.beginPath(); ctx.arc(0, 0, coreR, 0, Math.PI * 2); ctx.stroke();

      ctx.fillStyle = rgbStr(realm.ringPrimary, realm.isLight ? 0.18 : 0.26);
      ctx.beginPath();
      ctx.arc(0, 0, coreR * 0.94, -Math.PI / 2, Math.PI / 2);
      ctx.arc(0, coreR * 0.47, coreR * 0.47, Math.PI / 2, -Math.PI / 2, true);
      ctx.arc(0, -coreR * 0.47, coreR * 0.47, Math.PI / 2, -Math.PI / 2, false);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = rgbStr(realm.ringSecondary, 0.78); ctx.lineWidth = 1.1; ctx.stroke();

      ctx.fillStyle = rgbStr(realm.ringPrimary, 0.95); ctx.beginPath(); ctx.arc(0, -coreR * 0.47, coreR * 0.125, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = rgbStr(realm.ringAccent, 0.92); ctx.beginPath(); ctx.arc(0, coreR * 0.47, coreR * 0.125, 0, Math.PI * 2); ctx.fill();

      ctx.strokeStyle = rgbStr(realm.ringPrimary, 0.48); ctx.lineWidth = 1;
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2, r1 = coreR * 1.18, r2 = coreR * (i % 2 === 0 ? 1.56 : 1.34);
        ctx.beginPath(); ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1); ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2); ctx.stroke();
      }
      ctx.restore();
    }

    function drawArmillarySphere() {
      const cx = W * 0.5 + pointer.smoothNx * 16, cy = H * 0.405 + pointer.smoothNy * 12;
      const baseR = Math.min(W, H) * 0.285 * sphere.revealScale * (1 + sphere.pulse * 0.045);
      const fov = Math.max(600, baseR * 3.15);

      ctx.save(); ctx.translate(cx, cy);
      ctx.strokeStyle = rgbStr(realm.ringPrimary, realm.isLight ? 0.22 : 0.16); ctx.lineWidth = 1.0;
      ctx.setLineDash([3, 8]); ctx.beginPath(); ctx.arc(0, 0, baseR * 1.13, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2 + time * 0.05;
        ctx.fillStyle = rgbStr(realm.ringPrimary, realm.isLight ? 0.48 : 0.65);
        ctx.beginPath(); ctx.arc(Math.cos(a) * baseR * 1.13, Math.sin(a) * baseR * 1.13, 2.6, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();

      const t = time * realm.spinBoost;
      const rings = [
        { radius: baseR * 1.05, rotX: Math.PI * 0.06, rotY: 0, rotZ: 0, spin: t * 0.11, color: realm.ringPrimary, alpha: 0.82, lineWidth: 1.9, bloom: true, ticks: 4, tickLen: 7, glyphs: EARTHLY_BRANCHES, glyphRadius: baseR * 0.96, glyphSize: 13.5, steps: 96 },
        { radius: baseR * 1.01, rotX: Math.PI * 0.06, rotY: Math.PI * 0.5, rotZ: 0, spin: -t * 0.08, color: realm.ringPrimary, alpha: 0.44, lineWidth: 1.15, dashed: true, steps: 72 },
        { radius: baseR * 0.82, rotX: Math.PI * 0.38 + 0.41, rotY: Math.PI * 0.16, rotZ: t * 0.07, spin: -t * 0.23, color: realm.ringSecondary, alpha: 0.90, lineWidth: 2.1, bloom: true, ticks: 6, tickLen: 8, glyphs: BAGUA_SYMBOLS, glyphColor: realm.ringPrimary, glyphRadius: baseR * 0.73, glyphSize: 15, pearls: [{ angle: t * 0.55, r: 5.5, color: realm.ringPrimary }, { angle: t * 0.55 + Math.PI, r: 4.5, color: realm.ringAccent }], steps: 96 },
        { radius: baseR * 0.64, rotX: Math.PI * 0.52, rotY: -Math.PI * 0.24, rotZ: -t * 0.06, spin: t * 0.30, color: realm.ringPrimary, alpha: 0.78, lineWidth: 1.55, bloom: true, ticks: 8, tickLen: 6, glyphs: BAGUA_NAMES, glyphColor: realm.ringSecondary, glyphRadius: baseR * 0.56, glyphSize: 12.5, steps: 80 },
        { radius: baseR * 0.47, rotX: -Math.PI * 0.26, rotY: Math.PI * 0.34, rotZ: t * 0.14, spin: -t * 0.38, color: realm.ringSecondary, alpha: 0.66, lineWidth: 1.2, dashed: true, glyphs: SOLAR_TERMS, glyphColor: realm.ringPrimary, glyphRadius: baseR * 0.41, glyphSize: 10, steps: 64 }
      ];
      for (let i = 0; i < rings.length; i++) drawRingHemisphere(rings[i], false, cx, cy, fov);
      drawCelestialCore(cx, cy, baseR);
      for (let i = 0; i < rings.length; i++) drawRingHemisphere(rings[i], true, cx, cy, fov);
    }

    function drawAuspiciousClouds(dt) {
      for (let i = 0; i < auspiciousClouds.length; i++) {
        const cl = auspiciousClouds[i];
        cl.x += cl.vx * dt;
        if (cl.vx > 0 && cl.x > W + 140) cl.x = -140;
        if (cl.vx < 0 && cl.x < -140) cl.x = W + 140;
        ctx.save(); ctx.translate(cl.x + pointer.smoothNx * 12, cl.y + pointer.smoothNy * 6); ctx.scale(cl.scale, cl.scale);
        ctx.strokeStyle = rgbStr(realm.ringPrimary, cl.alpha * (realm.isLight ? 1.5 : 1.0)); ctx.lineWidth = 1.4; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-64, 6);
        ctx.bezierCurveTo(-48, 6, -42, -12, -24, -10); ctx.bezierCurveTo(-12, -8, -12, -22, 4, -20);
        ctx.bezierCurveTo(22, -18, 26, -2, 42, -4); ctx.bezierCurveTo(56, -5, 62, 6, 48, 10);
        ctx.bezierCurveTo(36, 13, 30, 4, 38, 0); ctx.moveTo(-46, 12); ctx.bezierCurveTo(-20, 14, 8, 14, 36, 12);
        ctx.stroke(); ctx.restore();
      }
    }

    function drawSkyAndCelestials(dt) {
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, realm.sky[0]); grad.addColorStop(0.42, realm.sky[1]); grad.addColorStop(0.75, realm.sky[2]); grad.addColorStop(1, realm.sky[3]);
      ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);

      const neb1x = W * 0.26 + Math.sin(time * 0.14) * 35 + pointer.smoothNx * 22, neb1y = H * 0.30 + Math.cos(time * 0.12) * 20;
      const g1 = ctx.createRadialGradient(neb1x, neb1y, 10, neb1x, neb1y, Math.max(W, H) * 0.48);
      g1.addColorStop(0, realm.nebulaA); g1.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g1; ctx.fillRect(0, 0, W, H);

      const neb2x = W * 0.74 + Math.cos(time * 0.11) * 30 - pointer.smoothNx * 18, neb2y = H * 0.40 + Math.sin(time * 0.15) * 22;
      const g2 = ctx.createRadialGradient(neb2x, neb2y, 10, neb2x, neb2y, Math.max(W, H) * 0.44);
      g2.addColorStop(0, realm.nebulaB); g2.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g2; ctx.fillRect(0, 0, W, H);

      const mx = W * 0.5 + pointer.smoothNx * 10, my = H * 0.405 + pointer.smoothNy * 8;
      const mr = Math.min(W, H) * (realm.isLight ? 0.135 : 0.125);
      const moonHalo = ctx.createRadialGradient(mx, my, mr * 0.35, mx, my, mr * 3.2);
      moonHalo.addColorStop(0, realm.moonGlow); moonHalo.addColorStop(0.45, realm.nebulaB); moonHalo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = moonHalo; ctx.beginPath(); ctx.arc(mx, my, mr * 3.2, 0, Math.PI * 2); ctx.fill();

      ctx.save(); ctx.globalAlpha = realm.isLight ? 0.26 : 0.15; ctx.fillStyle = realm.moonColor;
      ctx.beginPath(); ctx.arc(mx, my, mr, 0, Math.PI * 2); ctx.fill(); ctx.restore();

      if (realm.starAlpha > 0.05) {
        for (let i = 0; i < stars.length; i++) {
          const s = stars[i], sx = s.x * W + pointer.smoothNx * (4 + s.r * 3), sy = s.y * H + pointer.smoothNy * (3 + s.r * 2);
          const a = (0.42 + 0.58 * Math.sin(time * s.speed + s.phase)) * realm.starAlpha;
          ctx.fillStyle = s.warm ? rgbStr(realm.ringPrimary, a * 0.92) : rgbStr(realm.ringSecondary, a * 0.80);
          ctx.beginPath(); ctx.arc(sx, sy, s.r, 0, Math.PI * 2); ctx.fill();
        }
        ctx.font = '11px "ZCOOL XiaoWei", "Noto Serif SC", serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        for (let c = 0; c < constellations.length; c++) {
          const pts = constellations[c]; let minD = 9999;
          for (let i = 0; i < pts.length; i++) {
            const d = Math.hypot(pts[i].x * W + pointer.smoothNx * 9 - pointer.x, pts[i].y * H + pointer.smoothNy * 7 - pointer.y);
            if (d < minD) minD = d;
          }
          const proximity = Math.max(0, 1 - minD / 330);
          ctx.strokeStyle = rgbStr(realm.ringPrimary, (0.12 + proximity * 0.40) * realm.starAlpha); ctx.lineWidth = 0.8 + proximity * 0.75;
          ctx.beginPath();
          for (let i = 0; i < pts.length; i++) {
            const px = pts[i].x * W + pointer.smoothNx * 9, py = pts[i].y * H + pointer.smoothNy * 7;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
          for (let i = 0; i < pts.length; i++) {
            const px = pts[i].x * W + pointer.smoothNx * 9, py = pts[i].y * H + pointer.smoothNy * 7;
            ctx.fillStyle = rgbStr(realm.ringPrimary, (0.48 + proximity * 0.52) * realm.starAlpha);
            ctx.beginPath(); ctx.arc(px, py, 1.8 + proximity * 1.5, 0, Math.PI * 2); ctx.fill();
            if (proximity > 0.2) { ctx.fillStyle = rgbStr(realm.ringPrimary, proximity * 0.9 * realm.starAlpha); ctx.fillText(pts[i].label, px, py - 11); }
          }
        }
      }
      drawAuspiciousClouds(dt);
    }

    function drawMistBand(yBase, color, speed, amp) {
      ctx.save();
      const grad = ctx.createLinearGradient(0, yBase - 42, 0, yBase + 72);
      grad.addColorStop(0, 'rgba(0,0,0,0)'); grad.addColorStop(0.45, color); grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad; ctx.beginPath(); ctx.moveTo(-40, yBase + 85);
      for (let x = -40; x <= W + 40; x += 44) ctx.lineTo(x, yBase + Math.sin(x * 0.0048 + time * speed) * amp + Math.cos(x * 0.0095 - time * speed * 0.72) * (amp * 0.45));
      ctx.lineTo(W + 40, yBase + 85); ctx.closePath(); ctx.fill(); ctx.restore();
    }

    function drawDistantPagoda(px, py) {
      const s = Math.max(0.55, Math.min(1.0, W / 1450));
      ctx.save(); ctx.translate(px, py); ctx.scale(s, s);
      ctx.fillStyle = realm.mountains[2].fillTop; ctx.strokeStyle = realm.mountains[2].top; ctx.lineWidth = 0.9;
      let y = 4;
      for (let t = 0; t < 5; t++) {
        const w = 22 - t * 3.2, eaveW = w + 10 - t * 1.1, h = 11 - t * 0.8;
        ctx.fillRect(-w * 0.5, y - h, w, h);
        ctx.beginPath(); ctx.moveTo(-eaveW * 0.5, y - h + 2); ctx.quadraticCurveTo(0, y - h - 5, eaveW * 0.5, y - h + 2); ctx.lineTo(w * 0.55, y - h + 3); ctx.lineTo(-w * 0.55, y - h + 3); ctx.closePath(); ctx.fill(); ctx.stroke();
        if (t === 4 && !realm.isLight) { ctx.fillStyle = realm.lanternColor; ctx.fillRect(-1.5, y - h * 0.65, 3, 4); ctx.fillStyle = realm.mountains[2].fillTop; }
        y -= h + 1;
      }
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(0, y - 14); ctx.stroke(); ctx.restore();
    }

    function drawCliffPavilion(px, py) {
      const s = Math.max(0.72, Math.min(1.25, W / 1360));
      ctx.save(); ctx.translate(px, py); ctx.scale(s, s);
      ctx.fillStyle = realm.pavilionFill; ctx.strokeStyle = realm.mountains[3].top; ctx.lineWidth = 1.15;
      ctx.beginPath(); ctx.moveTo(-44, 6); ctx.lineTo(44, 6); ctx.lineTo(52, 22); ctx.lineTo(-52, 22); ctx.closePath(); ctx.fill();
      if (!realm.isLight) {
        const ig = ctx.createRadialGradient(0, -12, 2, 0, -12, 34);
        ig.addColorStop(0, 'rgba(255, 166, 72, 0.34)'); ig.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = ig; ctx.beginPath(); ctx.arc(0, -12, 34, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = realm.pavilionFill;
      }
      [-26, -9, 9, 26].forEach((x) => ctx.fillRect(x - 2, -26, 4, 32));
      ctx.fillRect(-30, -8, 60, 2.5); ctx.fillRect(-30, -2, 60, 2.5);
      ctx.beginPath(); ctx.moveTo(-56, -25); ctx.quadraticCurveTo(-24, -29, -16, -41); ctx.lineTo(16, -41); ctx.quadraticCurveTo(24, -29, 56, -25); ctx.quadraticCurveTo(32, -20, 28, -22); ctx.lineTo(-28, -22); ctx.quadraticCurveTo(-32, -20, -56, -25); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillRect(-15, -53, 30, 14);
      ctx.beginPath(); ctx.moveTo(-40, -49); ctx.quadraticCurveTo(-14, -55, 0, -74); ctx.quadraticCurveTo(14, -55, 40, -49); ctx.quadraticCurveTo(18, -45, 0, -47); ctx.quadraticCurveTo(-18, -45, -40, -49); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -74); ctx.lineTo(0, -84); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -85, 2.3, 0, Math.PI * 2); ctx.fillStyle = realm.mountains[3].top; ctx.fill();

      const lx = -40 + Math.sin(time * 2.1) * 4, ly = -12;
      ctx.strokeStyle = 'rgba(235, 195, 120, 0.72)'; ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.moveTo(-40, -24); ctx.lineTo(lx, ly - 5); ctx.stroke();
      const lg = ctx.createRadialGradient(lx, ly, 1, lx, ly, 26);
      lg.addColorStop(0, realm.lanternColor); lg.addColorStop(0.38, 'rgba(255, 130, 56, 0.36)'); lg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(lx, ly, 26, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = realm.lanternColor; ctx.beginPath(); ctx.ellipse(lx, ly, 3.8, 5.4, 0, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = realm.pavilionFill; ctx.strokeStyle = realm.pavilionFill; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(-56, 15); ctx.quadraticCurveTo(-68, -6, -86, -18); ctx.stroke();
      [{ x: -90, y: -22, rx: 24, ry: 7.5 }, { x: -73, y: -14, rx: 18, ry: 6 }, { x: -102, y: -14, rx: 14, ry: 5 }].forEach((c) => { ctx.beginPath(); ctx.ellipse(c.x, c.y, c.rx, c.ry, -0.1, 0, Math.PI * 2); ctx.fill(); });
      ctx.restore();
    }

    function drawRiverWater() {
      const waterY = H * 0.905;
      const wGrad = ctx.createLinearGradient(0, waterY, 0, H);
      wGrad.addColorStop(0, realm.riverTop); wGrad.addColorStop(1, realm.riverBottom);
      ctx.fillStyle = wGrad; ctx.fillRect(0, waterY, W, H - waterY);
      ctx.strokeStyle = rgbStr(realm.riverShimmer, realm.isLight ? 0.34 : 0.22); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, waterY); ctx.lineTo(W, waterY); ctx.stroke();
      const cx = W * 0.5 + pointer.smoothNx * 14;
      ctx.lineCap = 'round';
      for (let i = 0; i < 18; i++) {
        const frac = i / 18, ry = waterY + 5 + frac * (H - waterY - 8);
        const halfW = (140 - frac * 90) * (0.72 + 0.28 * Math.sin(time * 2.2 + i * 1.4));
        const drift = Math.sin(time * 1.8 + i * 0.9) * 14;
        ctx.strokeStyle = rgbStr(realm.riverShimmer, (1 - frac * 0.72) * (realm.isLight ? 0.32 : 0.28));
        ctx.lineWidth = 1.1 + (1 - frac) * 1.2;
        ctx.beginPath(); ctx.moveTo(cx - halfW + drift, ry); ctx.lineTo(cx + halfW + drift, ry); ctx.stroke();
      }
    }

    function drawLandscape() {
      const overscan = 76;
      for (let idx = 0; idx < mountainLayers.length; idx++) {
        const layer = mountainLayers[idx], palette = realm.mountains[idx];
        const shiftX = -pointer.smoothNx * layer.parallax, shiftY = -pointer.smoothNy * (layer.parallax * 0.22);
        ctx.save(); ctx.beginPath();
        let pavX = 0, pavY = 0, pagX = 0, pagY = 0;
        for (let i = 0; i < layer.pts.length; i++) {
          const p = layer.pts[i], x = -overscan + p.u * (W + overscan * 2) + shiftX, y = p.yNorm * H + shiftY;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          if (idx === 2 && Math.abs(p.u - 0.145) < 0.008) { pagX = x; pagY = y; }
          if (idx === 3 && Math.abs(p.u - 0.815) < 0.008) { pavX = x; pavY = y; }
        }
        ctx.lineTo(W + overscan + shiftX, H + 40); ctx.lineTo(-overscan + shiftX, H + 40); ctx.closePath();
        const mGrad = ctx.createLinearGradient(0, (layer.baseH - 0.16) * H, 0, H * 0.96);
        mGrad.addColorStop(0, palette.fillTop); mGrad.addColorStop(1, palette.fillBot);
        ctx.fillStyle = mGrad; ctx.fill();

        ctx.strokeStyle = palette.ridge; ctx.lineWidth = idx === 3 ? 1.25 : 0.95;
        for (let k = 0; k < layer.crests.length; k++) {
          const cr = layer.crests[k], sx = -overscan + cr.u * (W + overscan * 2) + shiftX, sy = cr.yNorm * H + shiftY;
          ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx + cr.lean * W * 0.35, sy + cr.drop * H * 0.55, sx + cr.lean * W, sy + cr.drop * H); ctx.stroke();
        }
        ctx.beginPath();
        for (let i = 0; i < layer.pts.length; i++) {
          const p = layer.pts[i], x = -overscan + p.u * (W + overscan * 2) + shiftX, y = p.yNorm * H + shiftY;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = palette.top; ctx.lineWidth = idx === 3 ? 2.1 : 1.35; ctx.stroke(); ctx.restore();
        if (idx === 2 && pagX > 0) drawDistantPagoda(pagX, pagY + 3);
        if (idx === 3 && pavX > 0) drawCliffPavilion(pavX, pavY + 4);
        if (idx < 3) drawMistBand((layer.baseH + 0.03) * H + shiftY, palette.mist, idx % 2 === 0 ? 0.35 : -0.28, 14 + idx * 4);
      }
      drawRiverWater();
    }

    function updateAndDrawCranes(dt) {
      for (let i = 0; i < cranes.length; i++) {
        const c = cranes[i]; c.x += c.vx * dt; c.y += Math.sin(time * 1.1 + c.wingPhase) * 6 * dt;
        if (c.x > W + 110) { c.x = -90; c.y = H * (0.15 + Math.random() * 0.22); }
        const flap = Math.sin(time * 3.8 + c.wingPhase);
        ctx.save(); ctx.translate(c.x, c.y); ctx.scale(c.scale, c.scale);
        const col = realm.isLight ? 'rgba(26, 42, 40, 0.78)' : rgbStr(realm.ringPrimary, 0.72);
        ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineCap = 'round';
        ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-14, 2); ctx.quadraticCurveTo(0, -1, 16, -2.5); ctx.stroke();
        ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(-2, -1); ctx.quadraticCurveTo(-8, -11 - flap * 9, -18, -6 - flap * 12); ctx.stroke();
        ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(2, -1); ctx.quadraticCurveTo(-2, -13 + flap * 10, -14, -4 + flap * 14); ctx.stroke();
        ctx.fillStyle = rgbStr(realm.ringAccent, 0.85); ctx.beginPath(); ctx.arc(14, -3.5, 1.3, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      }
    }

    function updateAndDrawLanterns(dt, dense) {
      const count = dense ? lanterns.length : 20;
      for (let i = 0; i < count; i++) {
        const l = lanterns[i]; l.y -= l.vy * l.z * dt; l.x += Math.sin(time * 0.8 + l.swayPhase) * l.swayAmp * 18 * dt;
        if (l.y < -40) { l.y = H + 30 + Math.random() * 60; l.x = Math.random() * W; }
        const flicker = 0.85 + 0.15 * Math.sin(time * 6.5 + l.flickerPhase), r = (dense ? 7.6 : 5.6) * l.z;
        const glow = ctx.createRadialGradient(l.x, l.y, 1, l.x, l.y, r * 4.8);
        glow.addColorStop(0, 'rgba(255,208,120,' + (0.68 * flicker * l.z) + ')'); glow.addColorStop(0.35, 'rgba(242,112,48,' + (0.28 * flicker * l.z) + ')'); glow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(l.x, l.y, r * 4.8, 0, Math.PI * 2); ctx.fill();
        ctx.save(); ctx.translate(l.x, l.y); ctx.fillStyle = 'rgba(255,170,74,' + (0.90 * l.z) + ')';
        ctx.beginPath(); ctx.moveTo(-r * 0.65, -r * 0.9); ctx.quadraticCurveTo(0, -r * 1.25, r * 0.65, -r * 0.9); ctx.lineTo(r * 0.45, r * 0.85); ctx.lineTo(-r * 0.45, r * 0.85); ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(255,246,210,' + (0.96 * flicker) + ')'; ctx.beginPath(); ctx.arc(0, r * 0.3, r * 0.28, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      }
    }

    function updateAndDrawPetals(dt, isLeaves) {
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i]; p.x += (p.vx + Math.sin(time * 1.4 + p.phase) * 18) * dt; p.y += p.vy * dt; p.rot += p.vrot * dt;
        if (p.x < -30 || p.y > H + 30) { p.x = Math.random() * (W + 220); p.y = -20 - Math.random() * 80; }
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        if (isLeaves) {
          ctx.fillStyle = i % 3 === 0 ? 'rgba(32,122,104,0.68)' : 'rgba(26,40,36,0.56)';
          ctx.beginPath(); ctx.moveTo(-p.size * 1.45, 0); ctx.quadraticCurveTo(0, -p.size * 0.46, p.size * 1.45, 0); ctx.quadraticCurveTo(0, p.size * 0.46, -p.size * 1.45, 0); ctx.fill();
        } else {
          ctx.fillStyle = i % 4 === 0 ? 'rgba(255,208,136,0.80)' : 'rgba(226,68,62,0.80)';
          ctx.beginPath(); ctx.ellipse(0, 0, p.size * 0.78, p.size * 0.46, 0, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
    }

    function updateAndDrawFlyingSwords(dt) {
      const cx = W * 0.5 + pointer.smoothNx * 16, cy = H * 0.405 + pointer.smoothNy * 12;
      for (let i = 0; i < flyingSwords.length; i++) {
        const sw = flyingSwords[i]; sw.angle += sw.speed * dt;
        let tx, ty, tz = 0;
        if (pointer.charging) {
          const vortexAngle = sw.angle * 3.5 + i * 0.4, vr = 42 + (i % 5) * 24 * (1 - pointer.chargePower * 0.45);
          tx = pointer.x + Math.cos(vortexAngle) * vr; ty = pointer.y + Math.sin(vortexAngle) * vr; tz = -100;
        } else {
          const raw = ringPoint(sw.orbitR * Math.min(1.15, Math.min(W, H) / 680), sw.angle, sw.tiltX, sw.tiltZ, time * 0.2);
          const pt = project3D(raw.x, raw.y, raw.z, cx, cy, 900);
          tx = pt.sx; ty = pt.sy; tz = pt.z;
        }
        sw.vx = sw.vx * 0.84 + (tx - sw.x) * 6.5 * dt; sw.vy = sw.vy * 0.84 + (ty - sw.y) * 6.5 * dt;
        sw.x += sw.vx; sw.y += sw.vy; sw.z += (tz - sw.z) * Math.min(1, dt * 6);
        if (Math.hypot(sw.vx, sw.vy) > 0.25) sw.heading = Math.atan2(sw.vy, sw.vx);
        sw.history.push({ x: sw.x, y: sw.y }); if (sw.history.length > 14) sw.history.shift();
        const depth = Math.max(0.45, Math.min(1.15, (600 - sw.z) / 650));
        if (sw.history.length > 2) {
          ctx.lineCap = 'round';
          for (let k = 1; k < sw.history.length; k++) {
            const frac = k / sw.history.length, h0 = sw.history[k - 1], h1 = sw.history[k];
            ctx.strokeStyle = rgbStr(realm.ringPrimary, frac * (pointer.charging ? 0.62 : 0.36) * depth);
            ctx.lineWidth = (pointer.charging ? 3.2 : 2.1) * frac * depth;
            ctx.beginPath(); ctx.moveTo(h0.x, h0.y); ctx.lineTo(h1.x, h1.y); ctx.stroke();
          }
        }
        ctx.save(); ctx.translate(sw.x, sw.y); ctx.rotate(sw.heading); ctx.scale(depth, depth);
        const L = sw.len;
        ctx.strokeStyle = rgbStr(realm.ringPrimary, 0.35); ctx.lineWidth = 4.6; ctx.beginPath(); ctx.moveTo(L * 0.65, 0); ctx.lineTo(-L * 0.35, 0); ctx.stroke();
        ctx.strokeStyle = rgbStr(realm.ringPrimary, 0.95); ctx.fillStyle = '#f2fffd'; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(L * 0.68, 0); ctx.lineTo(-L * 0.34, -2.3); ctx.lineTo(-L * 0.42, 0); ctx.lineTo(-L * 0.34, 2.3); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = rgbStr(realm.ringSecondary, 0.96); ctx.lineWidth = 2.0;
        ctx.beginPath(); ctx.moveTo(-L * 0.35, -5.6); ctx.lineTo(-L * 0.35, 5.6); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-L * 0.35, 0); ctx.lineTo(-L * 0.60, 0); ctx.stroke(); ctx.restore();
      }
    }

    function updateAndDrawInteractiveFX(dt) {
      for (let i = trail.length - 1; i >= 0; i--) { trail[i].life += dt; if (trail[i].life >= trail[i].maxLife) trail.splice(i, 1); }
      if (trail.length > 2) {
        ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        for (let i = 1; i < trail.length; i++) {
          const p0 = trail[i - 1], p1 = trail[i], ratio = 1 - p1.life / p1.maxLife, w = Math.max(0.8, p1.width * ratio);
          ctx.strokeStyle = rgbStr(realm.trailGlow, ratio * (realm.isLight ? 0.26 : 0.44)); ctx.lineWidth = w * 3.0; ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();
          ctx.strokeStyle = rgbStr(realm.trailColor, ratio * 0.90); ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();
        }
      }
      if (pointer.down && !pointer.dragging) {
        const held = (performance.now() - pointer.downTime) / 1000;
        if (held > 0.20) {
          pointer.charging = true; pointer.chargePower = Math.min(1, (held - 0.20) / 1.15);
          if (Math.random() < 0.72) {
            const a = Math.random() * Math.PI * 2, dist = 120 + Math.random() * 145;
            sparks.push({ x: pointer.x + Math.cos(a) * dist, y: pointer.y + Math.sin(a) * dist, vx: -Math.cos(a) * (165 + pointer.chargePower * 185), vy: -Math.sin(a) * (165 + pointer.chargePower * 185), size: 1.6 + Math.random() * 2.2, life: 0, maxLife: 0.65, color: Math.random() > 0.4 ? realm.ringPrimary : realm.ringSecondary, isSlash: true });
          }
          const vr = 28 + pointer.chargePower * 66;
          ctx.save(); ctx.translate(pointer.x, pointer.y); ctx.rotate(time * (2.2 + pointer.chargePower * 3.6));
          ctx.strokeStyle = rgbStr(realm.ringPrimary, 0.48 + pointer.chargePower * 0.5); ctx.lineWidth = 1.7; ctx.beginPath(); ctx.arc(0, 0, vr, 0, Math.PI * 2); ctx.stroke();
          ctx.setLineDash([6, 6]); ctx.strokeStyle = rgbStr(realm.ringSecondary, 0.78); ctx.beginPath(); ctx.arc(0, 0, vr * 0.72, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
          ctx.font = '600 ' + Math.round(12 + pointer.chargePower * 4) + 'px "ZCOOL XiaoWei", serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = rgbStr(realm.ringPrimary, 0.92);
          for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; ctx.fillText(BAGUA_SYMBOLS[i], Math.cos(a) * (vr * 0.86), Math.sin(a) * (vr * 0.86)); }
          ctx.restore();
        }
      }
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i]; rp.r += (rp.strong ? 520 : 250) * dt * (1 - rp.r / (rp.maxR * 1.15));
        const prog = rp.r / rp.maxR; if (prog >= 1) { ripples.splice(i, 1); continue; }
        const a = (1 - prog) * rp.alpha;
        ctx.save(); ctx.translate(rp.x, rp.y);
        ctx.strokeStyle = rgbStr(realm.ringPrimary, a); ctx.lineWidth = (rp.strong ? 2.8 : 1.6) * (1 - prog * 0.6); ctx.beginPath(); ctx.arc(0, 0, rp.r, 0, Math.PI * 2); ctx.stroke();
        ctx.rotate(rp.rot + prog * 1.4); ctx.setLineDash([12, 10]); ctx.strokeStyle = rgbStr(rp.strong ? realm.ringAccent : realm.ringSecondary, a * 0.78); ctx.lineWidth = 1.25; ctx.beginPath(); ctx.arc(0, 0, rp.r * 0.84, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      }
      for (let i = runes.length - 1; i >= 0; i--) {
        const rn = runes[i]; rn.life += dt; if (rn.life >= rn.maxLife) { runes.splice(i, 1); continue; }
        const prog = rn.life / rn.maxLife, easeIn = Math.min(1, prog / 0.14), fadeOut = prog > 0.45 ? 1 - (prog - 0.45) / 0.55 : 1;
        const box = 36 * rn.scale * (0.9 + easeIn * 0.15);
        ctx.save(); ctx.translate(rn.x, rn.y - prog * 44); ctx.globalAlpha = easeIn * fadeOut;
        ctx.fillStyle = rgbStr(realm.ringAccent, 0.90); ctx.beginPath(); ctx.roundRect(-box * 0.5, -box * 0.5, box, box, 5); ctx.fill();
        ctx.strokeStyle = 'rgba(255,244,224,0.86)'; ctx.lineWidth = 1.2; ctx.strokeRect(-box * 0.41, -box * 0.41, box * 0.82, box * 0.82);
        ctx.font = Math.round(box * 0.62) + 'px "Ma Shan Zheng", "STKaiti", serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff6ea'; ctx.fillText(rn.glyph, 0, 1.5); ctx.restore();
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i]; sp.life += dt; if (sp.life >= sp.maxLife) { sparks.splice(i, 1); continue; }
        sp.vx *= 0.96; sp.vy = sp.vy * 0.96 + 18 * dt; sp.x += sp.vx * dt; sp.y += sp.vy * dt;
        const a = 1 - sp.life / sp.maxLife;
        if (sp.isSlash) {
          const ang = Math.atan2(sp.vy, sp.vx), len = Math.min(24, Math.hypot(sp.vx, sp.vy) * 0.085 + 5);
          ctx.strokeStyle = rgbStr(sp.color, a * 0.92); ctx.lineWidth = sp.size * 0.72; ctx.beginPath(); ctx.moveTo(sp.x - Math.cos(ang) * len, sp.y - Math.sin(ang) * len); ctx.lineTo(sp.x + Math.cos(ang) * len * 0.4, sp.y + Math.sin(ang) * len * 0.4); ctx.stroke();
        } else {
          ctx.fillStyle = rgbStr(sp.color, a); ctx.beginPath(); ctx.arc(sp.x, sp.y, sp.size * a, 0, Math.PI * 2); ctx.fill();
        }
      }
      if (screenFlash > 0.005) { ctx.fillStyle = rgbStr(realm.ringPrimary, screenFlash); ctx.fillRect(0, 0, W, H); screenFlash *= 0.88; }
    }

    function tick(now) {
      const dt = Math.min(0.05, (now - lastTs) / 1000); lastTs = now; time += dt;
      pointer.smoothNx += (pointer.nx - pointer.smoothNx) * Math.min(1, dt * 4.5);
      pointer.smoothNy += (pointer.ny - pointer.smoothNy) * Math.min(1, dt * 4.5);
      sphere.revealScale += (1 - sphere.revealScale) * Math.min(1, dt * 2.2);
      sphere.pulse *= Math.pow(0.08, dt);
      if (!pointer.dragging) {
        sphere.velYaw += (0.0024 * realm.spinBoost - sphere.velYaw) * Math.min(1, dt * 2.4);
        sphere.velPitch *= Math.pow(0.05, dt); sphere.yaw += sphere.velYaw;
        sphere.pitch += (0.30 + pointer.smoothNy * 0.22 - sphere.pitch) * Math.min(1, dt * 2.2) + sphere.velPitch;
      }
      drawSkyAndCelestials(dt); updateAndDrawCranes(dt); drawArmillarySphere();
      if (realm.ambientMode === 'lanterns') updateAndDrawLanterns(dt, false);
      else if (realm.ambientMode === 'leaves') updateAndDrawPetals(dt, true);
      else if (realm.ambientMode === 'petals') { updateAndDrawLanterns(dt, true); updateAndDrawPetals(dt, false); }
      else if (realm.ambientMode === 'swords') updateAndDrawFlyingSwords(dt);
      drawLandscape(); updateAndDrawInteractiveFX(dt);
      requestAnimationFrame(tick);
    }

    function onPointerMove(e) {
      const x = e.clientX, y = e.clientY, dx = x - pointer.lastX, dy = y - pointer.lastY, speed = Math.hypot(dx, dy);
      pointer.x = x; pointer.y = y; pointer.nx = (x / W - 0.5) * 2; pointer.ny = (y / H - 0.5) * 2; pointer.active = true;
      if (pointer.down) {
        if (Math.hypot(x - pointer.downX, y - pointer.downY) > 14 && !pointer.charging) pointer.dragging = true;
        if (pointer.dragging) { sphere.yaw += dx * 0.008; sphere.pitch = Math.max(-0.9, Math.min(1.1, sphere.pitch + dy * 0.006)); sphere.velYaw = dx * 0.0045; sphere.velPitch = dy * 0.003; }
      }
      trail.push({ x, y, width: Math.max(1.4, Math.min(7.5, 6.2 - speed * 0.085)), life: 0, maxLife: 0.42 });
      if (trail.length > 44) trail.shift();
      if (speed > 7 && Math.random() < 0.48) spawnSparks(x, y, 1, Math.min(1.3, speed / 28), false);
      window.GuofengAudio.playBrushWhisper(x / W, speed);
      pointer.lastX = x; pointer.lastY = y;
    }

    function onPointerDown(e) {
      if (e.button !== undefined && e.button !== 0) return;
      pointer.down = true; pointer.dragging = false; pointer.charging = false; pointer.chargePower = 0;
      pointer.downTime = performance.now(); pointer.downX = e.clientX; pointer.downY = e.clientY;
      pointer.x = e.clientX; pointer.y = e.clientY; pointer.lastX = e.clientX; pointer.lastY = e.clientY;
    }

    function onPointerUp(e) {
      if (!pointer.down) return;
      const x = e.clientX, y = e.clientY;
      if (pointer.charging) triggerSupernova(x, y, pointer.chargePower);
      else if (!pointer.dragging) {
        spawnRipple(x, y, 165, false); spawnSparks(x, y, 22, 0.9, false); spawnRune(x, y);
        sphere.pulse = Math.min(1.1, sphere.pulse + 0.35); sphere.velYaw += 0.014;
        window.GuofengAudio.playPluck(x / W, 0.8);
      }
      pointer.down = false; pointer.dragging = false; pointer.charging = false; pointer.chargePower = 0;
    }

    function updateShichen() {
      const now = new Date();
      const stems = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
      const branches = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
      const aliases = ['夜半', '鸡鸣', '平旦', '日出', '食时', '隅中', '日中', '日昳', '晡时', '日入', '黄昏', '人定'];
      const keNames = ['初刻', '一刻', '二刻', '三刻', '四刻', '五刻', '六刻', '七刻'];
      const yr = now.getFullYear(), h = now.getHours(), m = now.getMinutes();
      const shichenIdx = Math.floor(((h + 1) % 24) / 2);
      const keIdx = Math.min(7, Math.floor((((h + 1) % 2) * 60 + m) / 15));
      const eraEl = document.getElementById('shichen-era'), timeEl = document.getElementById('shichen-time'), aliasEl = document.getElementById('shichen-alias');
      if (eraEl) eraEl.textContent = '岁次' + stems[(yr - 4) % 10] + branches[(yr - 4) % 12];
      if (timeEl) timeEl.textContent = branches[shichenIdx] + '时' + keNames[keIdx];
      if (aliasEl) aliasEl.textContent = aliases[shichenIdx];
    }

    function switchRealm(key) {
      if (!REALMS[key] || key === currentRealmKey) return;
      currentRealmKey = key; realm = REALMS[key];
      document.documentElement.setAttribute('data-realm', key);
      const titleEl = document.getElementById('realm-title'), subEl = document.getElementById('realm-subtitle');
      if (titleEl) titleEl.textContent = realm.title; if (subEl) subEl.textContent = realm.subtitle;
      document.querySelectorAll('.realm-btn').forEach((btn) => {
        const active = btn.dataset.realm === key;
        btn.classList.toggle('is-active', active); btn.setAttribute('aria-selected', String(active));
      });
      spawnRipple(W * 0.5, H * 0.405, Math.max(W, H) * 0.52, true);
      spawnSparks(W * 0.5, H * 0.405, 42, 1.05, true);
      sphere.pulse = 0.85; sphere.velYaw += 0.036;
      window.GuofengAudio.playChime(realm.index);
    }

    function cyclePoem() {
      poemIdx = (poemIdx + 1) % POEMS.length;
      const p1 = document.getElementById('poem-line-1'), p2 = document.getElementById('poem-line-2');
      if (p1 && p2) {
        p1.style.opacity = '0'; p2.style.opacity = '0';
        setTimeout(() => { p1.textContent = POEMS[poemIdx][0]; p2.textContent = POEMS[poemIdx][1]; p1.style.opacity = '1'; p2.style.opacity = '1'; }, 220);
      }
      window.GuofengAudio.playPluck(0.62, 0.55);
    }

    function toggleZen() { document.body.classList.toggle('is-zen'); }

    function bindUI() {
      canvas.addEventListener('pointermove', onPointerMove, { passive: true });
      canvas.addEventListener('pointerdown', onPointerDown);
      window.addEventListener('pointerup', onPointerUp);
      window.addEventListener('resize', resize);
      document.querySelectorAll('.realm-btn').forEach((btn) => btn.addEventListener('click', () => switchRealm(btn.dataset.realm)));
      const burstBtn = document.getElementById('burst-btn'); if (burstBtn) burstBtn.addEventListener('click', () => triggerSupernova(W * 0.5, H * 0.405, 1.0));
      const sealBtn = document.getElementById('seal-stamp'); if (sealBtn) sealBtn.addEventListener('click', () => triggerSupernova(W * 0.5, H * 0.405, 0.85));
      const audioBtn = document.getElementById('audio-btn'), audioLabel = document.getElementById('audio-label');
      if (audioBtn) audioBtn.addEventListener('click', () => { const on = window.GuofengAudio.toggle(); audioBtn.setAttribute('aria-pressed', String(on)); if (audioLabel) audioLabel.textContent = on ? '雅乐' : '静音'; });
      const zenBtn = document.getElementById('zen-btn'), zenRestore = document.getElementById('zen-restore');
      if (zenBtn) zenBtn.addEventListener('click', toggleZen); if (zenRestore) zenRestore.addEventListener('click', toggleZen);
      const poemBtn = document.getElementById('poem-btn'); if (poemBtn) poemBtn.addEventListener('click', cyclePoem);
      window.addEventListener('keydown', (e) => {
        if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
        const keys = ['celestial', 'verdant', 'crimson', 'swords'];
        if (e.key >= '1' && e.key <= '4') switchRealm(keys[Number(e.key) - 1]);
        else if (e.code === 'Space') { e.preventDefault(); triggerSupernova(W * 0.5, H * 0.405, 1.0); }
        else if (e.key === 'h' || e.key === 'H') toggleZen();
        else if (e.key === 'm' || e.key === 'M') audioBtn && audioBtn.click();
      });
    }

    function runIntro() {
      const curtain = document.getElementById('intro-curtain');
      if (!curtain) return;
      setTimeout(() => { curtain.classList.add('is-opening'); spawnRipple(W * 0.5, H * 0.405, Math.max(W, H) * 0.45, true); spawnSparks(W * 0.5, H * 0.405, 36, 0.9, true); }, 680);
      setTimeout(() => { curtain.classList.add('is-done'); }, 2050);
    }

    resize(); buildScene(); updateShichen(); setInterval(updateShichen, 15000); bindUI(); runIntro(); requestAnimationFrame(tick);
  })();
