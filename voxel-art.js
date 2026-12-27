/* =====================================================================
   CREATE // LAB — Procedural Isometric Voxel & Die-Cut Cogwheel Engine
   ===================================================================== */

window.CreateArt = (() => {
  const SVG_NS = 'http://www.w3.org/2000/svg';

  function el(tag, attrs = {}, parent = null) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      node.setAttribute(k, v);
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  /* -------------------------------------------------------------------
     Build a crisp Minecraft/Create-style die-cut sticker cogwheel SVG
     ------------------------------------------------------------------- */
  function buildCogSVG(targetGroup, opts) {
    const {
      teeth = 12,
      outerR = 72,
      innerR = 54,
      toothW = 16,
      bodyColor = '#F2B872',
      rimColor = '#D95E52',
      shadowColor = '#59273F',
      hubColor = '#8B949E',
      stickerPad = 7,
      spokeCount = 4
    } = opts;

    targetGroup.innerHTML = '';

    // White die-cut sticker base with plum offset shadow
    const stickerLayer = el('g', { filter: 'url(#stickerShadow)' }, targetGroup);
    const rotGroup = el('g', { class: 'cog-rotator' }, targetGroup);

    // Put sticker teeth behind rotator so the silhouette rotates cleanly inside a crisp white ring
    const stickerRot = el('g', { class: 'cog-rotator' }, stickerLayer);

    // Helper for blocky voxel tooth polygon
    function drawTeeth(parent, extra, fill, stroke, strokeW) {
      for (let i = 0; i < teeth; i++) {
        const angle = (360 / teeth) * i;
        el('rect', {
          x: -(toothW / 2) - extra,
          y: -outerR - extra,
          width: toothW + extra * 2,
          height: (outerR - innerR) + 12 + extra * 2,
          rx: 3,
          fill,
          stroke: stroke || 'none',
          'stroke-width': strokeW || 0,
          transform: `rotate(${angle})`
        }, parent);
      }
      el('circle', { cx: 0, cy: 0, r: innerR + extra, fill }, parent);
    }

    // Thick white die-cut backing
    drawTeeth(stickerRot, stickerPad, '#FFFFFF', null, 0);

    // Plum outline + colored teeth
    drawTeeth(rotGroup, 0, rimColor, shadowColor, 3.5);

    // Inner bevel face
    el('circle', {
      cx: 0,
      cy: 0,
      r: innerR - 2,
      fill: bodyColor,
      stroke: shadowColor,
      'stroke-width': 4
    }, rotGroup);

    // Decorative highlight ring
    el('circle', {
      cx: 0,
      cy: 0,
      r: innerR - 14,
      fill: 'none',
      stroke: 'rgba(255,255,255,0.45)',
      'stroke-width': 3,
      'stroke-dasharray': '10 6'
    }, rotGroup);

    // Cutout spokes / plum recess
    if (innerR > 38) {
      const holeR = innerR - 20;
      el('circle', {
        cx: 0,
        cy: 0,
        r: holeR,
        fill: shadowColor
      }, rotGroup);

      for (let s = 0; s < spokeCount; s++) {
        const a = (360 / spokeCount) * s;
        el('rect', {
          x: -7,
          y: -holeR - 2,
          width: 14,
          height: (holeR + 2) * 2,
          rx: 2,
          fill: rimColor,
          stroke: shadowColor,
          'stroke-width': 2,
          transform: `rotate(${a})`
        }, rotGroup);
      }
    }

    // Steel square Minecraft shaft hub
    el('rect', {
      x: -17,
      y: -17,
      width: 34,
      height: 34,
      rx: 5,
      fill: '#FFFFFF',
      stroke: shadowColor,
      'stroke-width': 3.5
    }, rotGroup);
    el('rect', {
      x: -11,
      y: -11,
      width: 22,
      height: 22,
      rx: 2,
      fill: hubColor,
      stroke: shadowColor,
      'stroke-width': 3
    }, rotGroup);
    // Stepped voxel shine
    el('rect', { x: -8, y: -8, width: 7, height: 11, fill: '#C4CCD4' }, rotGroup);
    el('rect', { x: -1, y: -8, width: 5, height: 5, fill: '#C4CCD4' }, rotGroup);

    return {
      setAngle(deg) {
        const tf = `rotate(${deg})`;
        stickerRot.setAttribute('transform', tf);
        rotGroup.setAttribute('transform', tf);
      }
    };
  }

  /* -------------------------------------------------------------------
     Hero Interlocking Gear Assembly Animator
     ------------------------------------------------------------------- */
  function initHeroGears() {
    const bigG = document.getElementById('heroBigCogGroup');
    const smallG = document.getElementById('heroSmallCogGroup');
    const thirdG = document.getElementById('heroThirdCogGroup');
    if (!bigG || !smallG || !thirdG) return null;

    const bigCog = buildCogSVG(bigG, {
      teeth: 16,
      outerR: 84,
      innerR: 66,
      toothW: 15,
      bodyColor: '#F2B872',
      rimColor: '#D95E52',
      shadowColor: '#59273F',
      hubColor: '#8B949E',
      stickerPad: 6,
      spokeCount: 4
    });

    const smallCog = buildCogSVG(smallG, {
      teeth: 8,
      outerR: 48,
      innerR: 34,
      toothW: 14,
      bodyColor: '#D95E52',
      rimColor: '#F2B872',
      shadowColor: '#59273F',
      hubColor: '#8B949E',
      stickerPad: 6,
      spokeCount: 2
    });

    const thirdCog = buildCogSVG(thirdG, {
      teeth: 10,
      outerR: 36,
      innerR: 25,
      toothW: 11,
      bodyColor: '#59A8D9',
      rimColor: '#3C7DA6',
      shadowColor: '#59273F',
      hubColor: '#F2B872',
      stickerPad: 5,
      spokeCount: 3
    });

    let rpm = 16;
    let direction = 1;
    let angle = 0;
    let last = performance.now();

    function frame(now) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      // degrees per second proportional to RPM (scaled for pleasant viewing)
      const degPerSec = rpm * 2.8 * direction;
      angle += degPerSec * dt;

      bigCog.setAngle(angle);
      // 16T driving 8T => opposite direction, exact 2x angular velocity
      smallCog.setAngle(-angle * 2 + 22.5);
      // Secondary decorative gear meshing off pinion
      thirdCog.setAngle(angle * 1.6 + 10);

      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);

    return {
      getState: () => ({ rpm, direction }),
      setRpm(next) {
        rpm = Math.max(4, Math.min(128, next));
        return rpm;
      },
      flip() {
        direction *= -1;
        return direction;
      }
    };
  }

  /* -------------------------------------------------------------------
     Interactive Isometric Voxel "Ponder" Diorama (Canvas 2D)
     ------------------------------------------------------------------- */
  function initPonderCanvas(canvas) {
    if (!canvas) return null;
    const ctx = canvas.getContext('2d');
    let currentStep = 0;
    let exploded = false;
    let explodeFactor = 0; // animated 0..1
    let time = 0;
    let last = performance.now();
    let stepEnterTime = 0;
    const particles = [];

    const TILE_W = 46;
    const TILE_H = 23;
    const BLOCK_H = 30;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(320, Math.round(rect.width || 760));
      const h = Math.max(300, Math.round(rect.height || 440));
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { w, h };
    }

    function iso(x, y, z, originX, originY, scale) {
      return {
        sx: originX + (x - z) * TILE_W * 0.5 * scale,
        sy: originY + (x + z) * TILE_H * 0.5 * scale - y * BLOCK_H * scale
      };
    }

    // Draw an isometric rectangular prism (Minecraft voxel box)
    function drawBox(x, y, z, wx, wy, wz, colors, originX, originY, scale, outline = '#59273F', lw = 2.2) {
      const p000 = iso(x, y, z, originX, originY, scale);
      const p100 = iso(x + wx, y, z, originX, originY, scale);
      const p001 = iso(x, y, z + wz, originX, originY, scale);
      const p101 = iso(x + wx, y, z + wz, originX, originY, scale);

      const p010 = iso(x, y + wy, z, originX, originY, scale);
      const p110 = iso(x + wx, y + wy, z, originX, originY, scale);
      const p011 = iso(x, y + wy, z + wz, originX, originY, scale);
      const p111 = iso(x + wx, y + wy, z + wz, originX, originY, scale);

      // Left face (z + wz)
      ctx.beginPath();
      ctx.moveTo(p011.sx, p011.sy);
      ctx.lineTo(p111.sx, p111.sy);
      ctx.lineTo(p101.sx, p101.sy);
      ctx.lineTo(p001.sx, p001.sy);
      ctx.closePath();
      ctx.fillStyle = colors.left;
      ctx.fill();
      if (outline) {
        ctx.strokeStyle = outline;
        ctx.lineWidth = lw;
        ctx.lineJoin = 'round';
        ctx.stroke();
      }

      // Right face (x + wx)
      ctx.beginPath();
      ctx.moveTo(p110.sx, p110.sy);
      ctx.lineTo(p111.sx, p111.sy);
      ctx.lineTo(p101.sx, p101.sy);
      ctx.lineTo(p100.sx, p100.sy);
      ctx.closePath();
      ctx.fillStyle = colors.right;
      ctx.fill();
      if (outline) {
        ctx.strokeStyle = outline;
        ctx.lineWidth = lw;
        ctx.lineJoin = 'round';
        ctx.stroke();
      }

      // Top face (y + wy)
      ctx.beginPath();
      ctx.moveTo(p010.sx, p010.sy);
      ctx.lineTo(p110.sx, p110.sy);
      ctx.lineTo(p111.sx, p111.sy);
      ctx.lineTo(p011.sx, p011.sy);
      ctx.closePath();
      ctx.fillStyle = colors.top;
      ctx.fill();
      if (outline) {
        ctx.strokeStyle = outline;
        ctx.lineWidth = lw;
        ctx.lineJoin = 'round';
        ctx.stroke();
      }

      // Optional top pixel bevel highlight
      if (colors.shine) {
        const s1 = iso(x + wx * 0.14, y + wy, z + wz * 0.14, originX, originY, scale);
        const s2 = iso(x + wx * 0.52, y + wy, z + wz * 0.14, originX, originY, scale);
        const s3 = iso(x + wx * 0.52, y + wy, z + wz * 0.34, originX, originY, scale);
        const s4 = iso(x + wx * 0.14, y + wy, z + wz * 0.34, originX, originY, scale);
        ctx.beginPath();
        ctx.moveTo(s1.sx, s1.sy); ctx.lineTo(s2.sx, s2.sy);
        ctx.lineTo(s3.sx, s3.sy); ctx.lineTo(s4.sx, s4.sy);
        ctx.closePath();
        ctx.fillStyle = colors.shine;
        ctx.fill();
      }
      void p000;
    }

    function drawGuideLine(x, y1, y2, z, originX, originY, scale) {
      const a = iso(x, y1, z, originX, originY, scale);
      const b = iso(x, y2, z, originX, originY, scale);
      ctx.save();
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = 'rgba(255, 246, 234, 0.65)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(a.sx, a.sy);
      ctx.lineTo(b.sx, b.sy);
      ctx.stroke();
      ctx.restore();
    }

    function drawIsoGear(cx, cy, cz, r, teeth, rot, fillTop, fillRim, originX, originY, scale) {
      const center = iso(cx, cy, cz, originX, originY, scale);
      ctx.save();
      ctx.translate(center.sx, center.sy);
      // Isometric ellipse squash matching tile ratio
      ctx.scale(1, 0.56);

      // White die-cut aura
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(0, 0, (r + 5) * scale, 0, Math.PI * 2);
      ctx.fill();

      ctx.rotate(rot);
      for (let i = 0; i < teeth; i++) {
        const a = (Math.PI * 2 / teeth) * i;
        ctx.save();
        ctx.rotate(a);
        ctx.fillStyle = fillRim;
        ctx.strokeStyle = '#59273F';
        ctx.lineWidth = 2.4 * scale;
        ctx.fillRect(-5 * scale, -(r + 6) * scale, 10 * scale, 14 * scale);
        ctx.strokeRect(-5 * scale, -(r + 6) * scale, 10 * scale, 14 * scale);
        ctx.restore();
      }
      ctx.fillStyle = fillTop;
      ctx.strokeStyle = '#59273F';
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.arc(0, 0, r * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#8B949E';
      ctx.fillRect(-7 * scale, -7 * scale, 14 * scale, 14 * scale);
      ctx.strokeRect(-7 * scale, -7 * scale, 14 * scale, 14 * scale);
      ctx.restore();
    }

    function drawWaterWheel(cx, cy, cz, rot, originX, originY, scale) {
      const center = iso(cx, cy, cz, originX, originY, scale);
      ctx.save();
      ctx.translate(center.sx, center.sy);
      // Vertical-plane isometric tilt
      ctx.transform(0.86, 0.45, 0, 1, 0, 0);

      // White sticker shadow halo
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(0, 0, 48 * scale, 0, Math.PI * 2);
      ctx.fill();

      ctx.rotate(rot);
      // Paddles
      for (let i = 0; i < 8; i++) {
        ctx.save();
        ctx.rotate((Math.PI / 4) * i);
        ctx.fillStyle = i % 2 === 0 ? '#D95E52' : '#F2B872';
        ctx.strokeStyle = '#59273F';
        ctx.lineWidth = 2.5 * scale;
        ctx.fillRect(-6 * scale, -44 * scale, 12 * scale, 22 * scale);
        ctx.strokeRect(-6 * scale, -44 * scale, 12 * scale, 22 * scale);
        ctx.restore();
      }

      // Rim ring
      ctx.lineWidth = 9 * scale;
      ctx.strokeStyle = '#59273F';
      ctx.beginPath();
      ctx.arc(0, 0, 32 * scale, 0, Math.PI * 2);
      ctx.stroke();

      ctx.lineWidth = 5 * scale;
      ctx.strokeStyle = '#F2B872';
      ctx.beginPath();
      ctx.arc(0, 0, 32 * scale, 0, Math.PI * 2);
      ctx.stroke();

      // Hub
      ctx.fillStyle = '#8B949E';
      ctx.strokeStyle = '#59273F';
      ctx.lineWidth = 2.5 * scale;
      ctx.beginPath();
      ctx.arc(0, 0, 10 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    function spawnSparks(x, y, z, color, count = 6) {
      for (let i = 0; i < count; i++) {
        particles.push({
          x, y, z,
          vx: (Math.random() - 0.5) * 1.4,
          vy: 1.2 + Math.random() * 1.8,
          vz: (Math.random() - 0.5) * 1.4,
          life: 0.7 + Math.random() * 0.4,
          maxLife: 1.1,
          color
        });
      }
    }

    // Pop-in ease helper
    function popY(delay, t) {
      const p = Math.max(0, Math.min(1, (t - delay) / 0.45));
      // Ease out back
      const c1 = 1.70158;
      const c3 = c1 + 1;
      const eased = 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2);
      return (1 - eased) * 2.2;
    }

    let lastStampCycle = -1;

    function drawLabel(text, x, y, z, bg, fg, originX, originY, scale) {
      const p = iso(x, y, z, originX, originY, scale);
      ctx.save();
      ctx.font = `700 ${Math.round(10 * Math.max(0.9, scale))}px "Silkscreen", monospace`;
      const tw = ctx.measureText(text).width;
      const bw = tw + 14;
      const bh = 20;
      const bx = p.sx - bw / 2;
      const by = p.sy - bh / 2;
      ctx.fillStyle = '#59273F';
      ctx.fillRect(bx + 3, by + 3, bw, bh);
      ctx.fillStyle = bg;
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.fillRect(bx, by, bw, bh);
      ctx.strokeRect(bx, by, bw, bh);
      ctx.fillStyle = fg;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, p.sx, p.sy + 0.5);
      ctx.restore();
    }

    function render(now) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      time += dt;
      stepEnterTime += dt;

      const targetExplode = exploded ? 1 : 0;
      explodeFactor += (targetExplode - explodeFactor) * Math.min(1, dt * 7);

      const { w, h } = resize();
      ctx.clearRect(0, 0, w, h);

      // Subtle internal blueprint radial spotlight & grid
      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 32) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
      }
      for (let gy = 0; gy < h; gy += 32) {
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
      }
      ctx.restore();

      const scale = Math.min(w / 620, h / 370) * 1.15;
      const originX = w * 0.5;
      const originY = h * 0.48 + explodeFactor * 36;

      // Exploded Y offsets per layer
      const yWater = explodeFactor * 0.0;
      const yBelt = explodeFactor * 1.05;
      const yGear = explodeFactor * 1.55;
      const yPress = explodeFactor * 2.45;

      // Draw crisp die-cut sticker shadow under base platform
      const GRID = 6;
      const startX = -3;
      const startZ = -3;

      // Baseplate outer white sticker outline (shadowed)
      const c0 = iso(startX - 0.18, -0.5, startZ - 0.18, originX, originY, scale);
      const c1 = iso(startX + GRID + 0.18, -0.5, startZ - 0.18, originX, originY, scale);
      const c2 = iso(startX + GRID + 0.18, -0.5, startZ + GRID + 0.18, originX, originY, scale);
      const c3 = iso(startX - 0.18, -0.5, startZ + GRID + 0.18, originX, originY, scale);

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(c0.sx, c0.sy + 14 * scale);
      ctx.lineTo(c1.sx, c1.sy + 14 * scale);
      ctx.lineTo(c2.sx, c2.sy + 14 * scale);
      ctx.lineTo(c3.sx, c3.sy + 14 * scale);
      ctx.closePath();
      ctx.fillStyle = '#59273F';
      ctx.fill();
      ctx.restore();

      // Baseplate slab
      drawBox(startX, -0.45, startZ, GRID, 0.45, GRID, {
        top: '#59A8D9',
        left: '#3C7DA6',
        right: '#59273F'
      }, originX, originY, scale, '#FFFFFF', 2.8);

      // Checkered blueprint tiles on top face
      for (let tx = 0; tx < GRID; tx++) {
        for (let tz = 0; tz < GRID; tz++) {
          const isAlt = (tx + tz) % 2 === 0;
          const p0 = iso(startX + tx, 0.01, startZ + tz, originX, originY, scale);
          const p1 = iso(startX + tx + 1, 0.01, startZ + tz, originX, originY, scale);
          const p2 = iso(startX + tx + 1, 0.01, startZ + tz + 1, originX, originY, scale);
          const p3 = iso(startX + tx, 0.01, startZ + tz + 1, originX, originY, scale);
          ctx.beginPath();
          ctx.moveTo(p0.sx, p0.sy); ctx.lineTo(p1.sx, p1.sy);
          ctx.lineTo(p2.sx, p2.sy); ctx.lineTo(p3.sx, p3.sy);
          ctx.closePath();
          ctx.fillStyle = isAlt ? '#4B95C4' : '#3C7DA6';
          ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,0.28)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Vertical explode alignment lines
      if (explodeFactor > 0.08) {
        if (currentStep >= 1) drawGuideLine(-1.2, 0.1, 1.3 + yGear, -1.2, originX, originY, scale);
        if (currentStep >= 2) drawGuideLine(0.3, 0.1, 0.9 + yBelt, 1.0, originX, originY, scale);
        if (currentStep >= 3) drawGuideLine(0.5, 0.5 + yBelt, 2.3 + yPress, 0.5, originX, originY, scale);
      }

      // --- STEP 0+: Depot & lonely brass ingot (the problem) ---
      drawBox(0, 0.02 + yBelt * 0.65, 0, 1.2, 0.45, 1.2, {
        top: '#8B949E',
        left: '#6E7681',
        right: '#59273F',
        shine: '#C4CCD4'
      }, originX, originY, scale);

      if (currentStep < 3) {
        const bob = Math.sin(time * 3.5) * 0.12;
        drawBox(0.32, 0.48 + yBelt * 0.65 + bob, 0.38, 0.55, 0.25, 0.38, {
          top: '#FFDCA9',
          left: '#F2B872',
          right: '#D95E52'
        }, originX, originY, scale);

        if (currentStep === 0) {
          drawLabel('MANUAL!?', 0.6, 1.7 + bob, 0.6, '#D95E52', '#FFFFFF', originX, originY, scale);
        }
      }

      // --- STEP 1+: Water stream + Water Wheel + Shaft ---
      if (currentStep >= 1) {
        const py = popY(0.0, stepEnterTime) * (currentStep === 1 ? 1 : 0);
        // Water channel
        drawBox(-2.8, 0.02 + yWater + py, -2.5, 1.35, 0.55, 4.3, {
          top: '#78C7F2',
          left: '#59A8D9',
          right: '#255473',
          shine: 'rgba(255,255,255,0.65)'
        }, originX, originY, scale, '#FFFFFF', 2);

        // Animated water ripple stripes
        for (let i = 0; i < 4; i++) {
          const wz = -2.2 + ((time * 1.1 + i * 1.05) % 3.8);
          const wp = iso(-2.12, 0.58 + yWater + py, wz, originX, originY, scale);
          ctx.fillStyle = 'rgba(255,255,255,0.75)';
          ctx.fillRect(wp.sx - 10 * scale, wp.sy - 2 * scale, 18 * scale, 4 * scale);
        }

        // Steel shaft from wheel into gearbox
        drawBox(-1.6, 0.95 + yWater + py, -0.75, 1.8, 0.32, 0.32, {
          top: '#C4CCD4',
          left: '#8B949E',
          right: '#59273F'
        }, originX, originY, scale);

        // Spinning Water Wheel
        drawWaterWheel(-1.55, 1.1 + yWater + py, -0.58, time * 1.8, originX, originY, scale);

        // Brass Gearbox housing
        drawBox(-0.3, 0.52 + yWater + py, -1.05, 1.05, 1.05, 1.05, {
          top: '#F2B872',
          left: '#D95E52',
          right: '#59273F',
          shine: '#FFDCA9'
        }, originX, originY, scale);

        if (currentStep === 1) {
          drawLabel('16 RPM // 256 SU', -1.2, 2.75, -0.8, '#F2B872', '#2B101D', originX, originY, scale);
        }
      }

      // --- STEP 2+: Gear Ratios + Moving Conveyor Belt ---
      if (currentStep >= 2) {
        const py = popY(0.05, stepEnterTime) * (currentStep === 2 ? 1 : 0);

        // Conveyor Belt spanning left-to-right across the platform
        drawBox(-0.85, 0.08 + yBelt + py, 0.95, 3.65, 0.34, 0.95, {
          top: '#586069',
          left: '#3E464E',
          right: '#59273F'
        }, originX, originY, scale);

        // Moving belt slats
        for (let i = 0; i < 6; i++) {
          const bx = -0.65 + ((time * 1.1 + i * 0.58) % 3.3);
          drawBox(bx, 0.42 + yBelt + py, 1.03, 0.14, 0.06, 0.78, {
            top: '#C4CCD4',
            left: '#8B949E',
            right: '#59273F'
          }, originX, originY, scale, null);
        }

        // Belt rollers
        drawBox(-0.92, 0.06 + yBelt + py, 0.92, 0.36, 0.42, 1.02, {
          top: '#F2B872', left: '#D95E52', right: '#59273F'
        }, originX, originY, scale);
        drawBox(2.55, 0.06 + yBelt + py, 0.92, 0.36, 0.42, 1.02, {
          top: '#F2B872', left: '#D95E52', right: '#59273F'
        }, originX, originY, scale);

        // Big 16T Brass Cog driving Small 8T Terracotta Cog (exact 2:1 ratio!)
        drawIsoGear(0.2, 1.68 + yGear + py, -0.5, 29, 12, time * 1.6, '#F2B872', '#D95E52', originX, originY, scale);
        drawIsoGear(1.25, 1.68 + yGear + py, -0.1, 18, 8, -time * 3.2 + 0.3, '#D95E52', '#F2B872', originX, originY, scale);

        if (currentStep === 2) {
          drawLabel('2× SPEED RATIO!', 0.85, 2.75 + yGear, -0.2, '#59A8D9', '#2B101D', originX, originY, scale);
        }

        // Ingot gliding on belt in step 2 (before stamping)
        if (currentStep === 2) {
          const ix = -0.6 + ((time * 0.95) % 2.95);
          drawBox(ix, 0.46 + yBelt + py, 1.24, 0.52, 0.22, 0.34, {
            top: '#FFDCA9',
            left: '#F2B872',
            right: '#D95E52'
          }, originX, originY, scale);
        }
      }

      // --- STEP 3: Mechanical Press + Stamping Ingot -> Brass Sheet + Funnel ---
      if (currentStep >= 3) {
        const py = popY(0.05, stepEnterTime);
        const cycle = (time * 0.95) % 1;
        const cycleIndex = Math.floor(time * 0.95);

        // Press piston plunge curve
        let plunge = 0;
        if (cycle > 0.38 && cycle < 0.52) {
          plunge = (cycle - 0.38) / 0.14;
        } else if (cycle >= 0.52 && cycle < 0.68) {
          plunge = 1 - (cycle - 0.52) / 0.16;
        }

        // Emit spark burst at impact
        if (cycle >= 0.5 && lastStampCycle !== cycleIndex) {
          lastStampCycle = cycleIndex;
          spawnSparks(0.7, 0.55 + yBelt, 1.4, '#FFDCA9', 8);
          spawnSparks(0.7, 0.55 + yBelt, 1.4, '#D95E52', 4);
        }

        // Item sliding along belt — gets flattened AFTER passing x=0.65!
        const ix = -0.65 + (cycle * 3.1);
        const stamped = cycle > 0.5;
        if (ix < 2.25) {
          drawBox(
            ix,
            0.46 + yBelt,
            1.22,
            stamped ? 0.68 : 0.5,
            stamped ? 0.09 : 0.24,
            stamped ? 0.52 : 0.36,
            {
              top: stamped ? '#FFF6EA' : '#FFDCA9',
              left: '#F2B872',
              right: '#D95E52'
            },
            originX, originY, scale
          );
        }

        // Brass Storage Funnel & Crate at the exit
        drawBox(2.05, 0.45 + yBelt, 1.0, 0.85, 0.95, 0.85, {
          top: '#F2B872',
          left: '#D95E52',
          right: '#59273F',
          shine: '#FFDCA9'
        }, originX, originY, scale);
        drawBox(1.85, 0.62 + yBelt, 1.18, 0.26, 0.45, 0.52, {
          top: '#FFDCA9',
          left: '#F2B872',
          right: '#59273F'
        }, originX, originY, scale);

        // Moving Piston head
        drawBox(0.32, 1.38 - plunge * 0.72 + yPress * 0.82 + py, 1.05, 0.76, 0.28, 0.76, {
          top: '#C4CCD4',
          left: '#8B949E',
          right: '#59273F'
        }, originX, originY, scale);
        // Piston rod
        drawBox(0.56, 1.65 - plunge * 0.72 + yPress * 0.82 + py, 1.29, 0.28, 0.85, 0.28, {
          top: '#E5E9F0',
          left: '#8B949E',
          right: '#59273F'
        }, originX, originY, scale);

        // Mechanical Press Casing overhead
        drawBox(0.18, 1.98 + yPress + py, 0.9, 1.05, 0.95, 1.05, {
          top: '#F2B872',
          left: '#D95E52',
          right: '#59273F',
          shine: '#FFDCA9'
        }, originX, originY, scale);

        drawLabel(stamped ? 'STAMPED! ✓' : 'AUTOMATED', 0.7, 3.6 + yPress, 1.3, stamped ? '#F2B872' : '#59273F', stamped ? '#2B101D' : '#F2B872', originX, originY, scale);
      }

      // Render particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.z += pt.vz * dt;
        pt.vy -= 4.2 * dt;
        pt.life -= dt;
        if (pt.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        const sp = iso(pt.x, pt.y, pt.z, originX, originY, scale);
        const s = (4 + 3 * (pt.life / pt.maxLife)) * scale;
        ctx.fillStyle = pt.color;
        ctx.fillRect(sp.sx - s / 2, sp.sy - s / 2, s, s);
      }

      requestAnimationFrame(render);
    }

    requestAnimationFrame(render);

    return {
      setStep(index) {
        currentStep = index;
        stepEnterTime = 0;
        if (index === 3) spawnSparks(0.7, 1.0, 1.4, '#F2B872', 10);
      },
      setExploded(val) {
        exploded = val;
      },
      getStep: () => currentStep
    };
  }

  /* -------------------------------------------------------------------
     Kinetic Gear Lab Live Chain SVG Renderer
     ------------------------------------------------------------------- */
  function initLabChain(svg) {
    if (!svg) return null;
    let rotors = [];
    let currentRpm = 16;
    let overstressed = false;
    let stageA = 1;
    let stageB = 1;
    let angle = 0;
    let last = performance.now();

    function drawStaticBlockCog(x, y, r, teeth, body, rim) {
      const g = el('g', { transform: `translate(${x}, ${y})` }, svg);
      const inner = el('g', {}, g);

      // Sticker outline
      const pad = 4;
      for (let i = 0; i < teeth; i++) {
        const a = (360 / teeth) * i;
        el('rect', { x: -7 - pad, y: -r - 8 - pad, width: 14 + pad * 2, height: 18 + pad * 2, rx: 2, fill: '#FFFFFF', transform: `rotate(${a})` }, inner);
      }
      el('circle', { cx: 0, cy: 0, r: r + pad, fill: '#FFFFFF' }, inner);

      // Colored teeth
      for (let i = 0; i < teeth; i++) {
        const a = (360 / teeth) * i;
        el('rect', { x: -7, y: -r - 8, width: 14, height: 18, rx: 2, fill: rim, stroke: '#59273F', 'stroke-width': 2.5, transform: `rotate(${a})` }, inner);
      }
      el('circle', { cx: 0, cy: 0, r, fill: body, stroke: '#59273F', 'stroke-width': 3 }, inner);
      el('rect', { x: -10, y: -10, width: 20, height: 20, rx: 2, fill: '#8B949E', stroke: '#59273F', 'stroke-width': 2.5 }, inner);
      return inner;
    }

    function renderDiagram(state) {
      currentRpm = state.finalRpm;
      overstressed = state.overstressed;
      stageA = state.stageA;
      stageB = state.stageB;
      rotors = [];
      svg.innerHTML = '';

      // Connecting drive belt / shafts
      el('rect', { x: 90, y: 122, width: 495, height: 16, rx: 4, fill: '#FFFFFF' }, svg);
      el('rect', { x: 94, y: 126, width: 487, height: 8, rx: 2, fill: '#8B949E', stroke: '#59273F', 'stroke-width': 2 }, svg);

      // Power Source Card
      const srcG = el('g', { transform: 'translate(22, 72)' }, svg);
      el('rect', { x: 5, y: 6, width: 112, height: 114, rx: 14, fill: '#59273F' }, srcG);
      el('rect', { x: 0, y: 0, width: 112, height: 114, rx: 14, fill: state.source.color, stroke: '#FFFFFF', 'stroke-width': 4 }, srcG);
      const srcSpin = el('text', { x: 56, y: 48, 'text-anchor': 'middle', 'font-size': '34', fill: '#FFFFFF' }, srcG);
      srcSpin.textContent = state.source.icon;
      const srcName = el('text', { x: 56, y: 78, 'text-anchor': 'middle', 'font-family': 'Chakra Petch, sans-serif', 'font-weight': '700', 'font-size': '13', fill: '#2B101D' }, srcG);
      srcName.textContent = state.source.name.toUpperCase();
      const srcRpm = el('text', { x: 56, y: 98, 'text-anchor': 'middle', 'font-family': 'JetBrains Mono, monospace', 'font-weight': '800', 'font-size': '12', fill: '#FFFFFF' }, srcG);
      srcRpm.textContent = `${state.source.rpm} RPM`;

      // Stage 1 Cog
      const r1 = state.stageA === 2 ? 26 : state.stageA === 0.5 ? 44 : 35;
      const cog1 = drawStaticBlockCog(222, 130, r1, state.stageA === 0.5 ? 12 : 8, '#F2B872', '#D95E52');
      rotors.push({ node: cog1, ratio: state.stageA, dir: 1 });
      const l1 = el('text', { x: 222, y: 215, 'text-anchor': 'middle', 'font-family': 'Silkscreen, monospace', 'font-size': '10', fill: '#F2B872' }, svg);
      l1.textContent = `STG 1: ${state.stageA}×`;

      // Stage 2 Cog
      const r2 = state.stageB === 2 ? 26 : state.stageB === 0.5 ? 44 : 35;
      const cog2 = drawStaticBlockCog(356, 130, r2, state.stageB === 0.5 ? 12 : 8, '#59A8D9', '#3C7DA6');
      rotors.push({ node: cog2, ratio: state.stageA * state.stageB, dir: -1 });
      const l2 = el('text', { x: 356, y: 215, 'text-anchor': 'middle', 'font-family': 'Silkscreen, monospace', 'font-size': '10', fill: '#9ED1EE' }, svg);
      l2.textContent = `STG 2: ${state.stageB}×`;

      // Speed banner arrow
      const outBadge = el('g', { transform: 'translate(198, 22)' }, svg);
      el('rect', { width: 185, height: 28, rx: 7, fill: '#59273F', stroke: '#FFFFFF', 'stroke-width': 2.5 }, outBadge);
      const outTxt = el('text', { x: 92, y: 18, 'text-anchor': 'middle', 'font-family': 'JetBrains Mono, monospace', 'font-weight': '800', 'font-size': '12', fill: state.overstressed ? '#D95E52' : '#F2B872' }, outBadge);
      outTxt.textContent = state.overstressed ? '⚠ OVERSTRESSED!' : `OUT: ${state.finalRpm} RPM`;

      // Attached Machines Column
      const mList = state.activeMachines;
      if (mList.length === 0) {
        const emptyG = el('g', { transform: 'translate(455, 88)' }, svg);
        el('rect', { width: 195, height: 84, rx: 12, fill: 'rgba(89,39,63,0.45)', stroke: '#FFFFFF', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, emptyG);
        const et = el('text', { x: 97, y: 47, 'text-anchor': 'middle', 'font-family': 'Chakra Petch, sans-serif', 'font-weight': '700', 'font-size': '14', fill: '#FFF6EA' }, emptyG);
        et.textContent = 'TOGGLE A MACHINE';
      } else {
        const totalH = mList.length * 46 + (mList.length - 1) * 8;
        const startY = Math.max(24, 130 - totalH / 2);
        mList.forEach((m, i) => {
          const y = startY + i * 54;
          const mg = el('g', { transform: `translate(456, ${y})` }, svg);
          el('rect', { x: 4, y: 4, width: 196, height: 46, rx: 9, fill: '#59273F' }, mg);
          el('rect', {
            x: 0, y: 0, width: 196, height: 46, rx: 9,
            fill: state.overstressed ? '#D95E52' : '#FFF6EA',
            stroke: '#FFFFFF', 'stroke-width': 3
          }, mg);
          const ic = el('text', { x: 22, y: 29, 'text-anchor': 'middle', 'font-size': '18' }, mg);
          ic.textContent = m.emoji;
          const nm = el('text', { x: 42, y: 22, 'font-family': 'Chakra Petch, sans-serif', 'font-weight': '700', 'font-size': '13', fill: state.overstressed ? '#FFFFFF' : '#2B101D' }, mg);
          nm.textContent = m.name;
          const sc = el('text', { x: 42, y: 37, 'font-family': 'JetBrains Mono, monospace', 'font-weight': '700', 'font-size': '11', fill: state.overstressed ? '#FFDCA9' : '#3C7DA6' }, mg);
          const cost = Math.round(m.baseSu * (state.finalRpm / 16));
          sc.textContent = `${cost} SU @ ${state.finalRpm} RPM`;
        });
      }

      // Source ratio label
      const sLbl = el('text', { x: 78, y: 215, 'text-anchor': 'middle', 'font-family': 'Silkscreen, monospace', 'font-size': '10', fill: '#FFF6EA' }, svg);
      sLbl.textContent = `${state.source.maxSu} SU CAP`;
      void stageA; void stageB;
    }

    function tick(now) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (overstressed) {
        // Jitter locked gears
        const shake = Math.sin(now * 0.07) * 4;
        rotors.forEach((r) => {
          r.node.setAttribute('transform', `rotate(${shake * r.dir})`);
        });
      } else {
        angle += currentRpm * 2.5 * dt;
        rotors.forEach((r) => {
          r.node.setAttribute('transform', `rotate(${angle * r.dir})`);
        });
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    return { render: renderDiagram };
  }

  return { initHeroGears, initPonderCanvas, initLabChain };
})();
