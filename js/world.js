// 大新國小 3D 實景校園 ＋ 臺中捷運綠線 ＋ 文心森林公園 ＋ IKEA 臺中店 建模引擎
window.CampusWorld = (function () {
  function makeCanvasTexture(width, height, drawFn) {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    drawFn(ctx, width, height);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  function makeSignTexture(title, subtitle, bg, fg, accent) {
    return makeCanvasTexture(1024, 256, (ctx, w, h) => {
      ctx.fillStyle = bg || "#ffffff";
      ctx.fillRect(0, 0, w, h);
      if (accent) {
        ctx.fillStyle = accent;
        ctx.fillRect(0, 0, w, 18);
        ctx.fillRect(0, h - 18, w, 18);
      }
      ctx.strokeStyle = accent || "#1c7ed6";
      ctx.lineWidth = 10;
      ctx.strokeRect(10, 10, w - 20, h - 20);

      ctx.fillStyle = fg || "#102a43";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      if (subtitle) {
        ctx.font = "bold 62px 'Noto Sans TC','Microsoft JhengHei',sans-serif";
        ctx.fillText(title, w / 2, h * 0.39);
        ctx.font = "bold 36px 'Noto Sans TC','Microsoft JhengHei',sans-serif";
        ctx.fillStyle = accent || "#1971c2";
        ctx.fillText(subtitle, w / 2, h * 0.74);
      } else {
        ctx.font = "bold 76px 'Noto Sans TC','Microsoft JhengHei',sans-serif";
        ctx.fillText(title, w / 2, h * 0.52);
      }
    });
  }

  // 真實考據：米白象牙磁磚＋薄荷綠水平飾帶＋教室窗戶
  function makeFacadeTexture(floors, cols, variant) {
    const tex = makeCanvasTexture(512, 512, (ctx, w, h) => {
      ctx.fillStyle = variant === "hall" ? "#f1e4cf" : "#f6eedb";
      ctx.fillRect(0, 0, w, h);

      // Subtle ceramic tile grid
      ctx.strokeStyle = "rgba(180, 165, 140, 0.25)";
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 16) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 0; y < h; y += 16) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      const fh = h / floors;
      const cw = w / cols;
      for (let f = 0; f < floors; f++) {
        const y0 = f * fh;
        // Mint green spandrel band (大新實景招牌薄荷綠飾帶)
        ctx.fillStyle = variant === "hall" ? "#d69f7e" : "#8fd3b6";
        ctx.fillRect(0, y0 + fh * 0.76, w, fh * 0.2);

        // Soft cream balcony slab shadow
        ctx.fillStyle = "rgba(95, 108, 120, 0.16)";
        ctx.fillRect(0, y0 + fh * 0.94, w, fh * 0.06);

        // Classroom windows
        for (let c = 0; c < cols; c++) {
          const wx = c * cw + cw * 0.14;
          const wy = y0 + fh * 0.16;
          const ww = cw * 0.72;
          const wh = fh * 0.54;

          // Window frame
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(wx - 3, wy - 3, ww + 6, wh + 6);

          // Tinted glass gradient
          const grad = ctx.createLinearGradient(wx, wy, wx, wy + wh);
          grad.addColorStop(0, "#4c7ea8");
          grad.addColorStop(0.55, "#74a9cf");
          grad.addColorStop(1, "#335c81");
          ctx.fillStyle = grad;
          ctx.fillRect(wx, wy, ww, wh);

          // White window mullions
          ctx.fillStyle = "#eef6fc";
          ctx.fillRect(wx + ww * 0.48, wy, 3, wh);
          ctx.fillRect(wx, wy + wh * 0.52, ww, 2);
        }
      }
    });
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    return tex;
  }

  function makeSunMosaicTexture() {
    return makeCanvasTexture(512, 512, (ctx, w, h) => {
      const cx = w / 2, cy = h / 2;
      ctx.fillStyle = "#efe5cf";
      ctx.fillRect(0, 0, w, h);

      // Concentric sun mosaic rings
      ctx.beginPath();
      ctx.arc(cx, cy, 236, 0, Math.PI * 2);
      ctx.fillStyle = "#fff3bf";
      ctx.fill();
      ctx.lineWidth = 10;
      ctx.strokeStyle = "#f08c00";
      ctx.stroke();

      // 16 sun rays
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(a);
        ctx.beginPath();
        ctx.moveTo(105, -18);
        ctx.lineTo(222, 0);
        ctx.lineTo(105, 18);
        ctx.closePath();
        ctx.fillStyle = i % 2 === 0 ? "#f59f00" : "#ff922b";
        ctx.fill();
        ctx.restore();
      }

      // Inner sun face circle
      ctx.beginPath();
      ctx.arc(cx, cy, 112, 0, Math.PI * 2);
      ctx.fillStyle = "#ffd43b";
      ctx.fill();
      ctx.lineWidth = 8;
      ctx.strokeStyle = "#e8590c";
      ctx.stroke();

      ctx.fillStyle = "#9c4221";
      ctx.font = "bold 46px 'Noto Sans TC','Microsoft JhengHei',sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("太陽廣場", cx, cy);
    });
  }

  function makeTrackTexture() {
    return makeCanvasTexture(1024, 1024, (ctx, w, h) => {
      // Campus warm ground border
      ctx.fillStyle = "#dce8dc";
      ctx.fillRect(0, 0, w, h);

      // Outer ocean-blue PU oval (藍海操場)
      const cx = w / 2, cy = h / 2;
      const drawCapsule = (rx, ry, fill, stroke, lw) => {
        const straight = Math.max(0, ry - rx);
        ctx.beginPath();
        ctx.arc(cx, cy - straight, rx, Math.PI, 0, false);
        ctx.lineTo(cx + rx, cy + straight);
        ctx.arc(cx, cy + straight, rx, 0, Math.PI, false);
        ctx.closePath();
        if (fill) { ctx.fillStyle = fill; ctx.fill(); }
        if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
      };

      // Green safety apron
      drawCapsule(485, 495, "#40c057", null, 0);
      // Sky-blue PU track
      drawCapsule(445, 470, "#2b96e8", "#ffffff", 6);
      // 5 white running lanes
      for (let i = 1; i <= 4; i++) {
        drawCapsule(445 - i * 24, 470 - i * 24, null, "rgba(255,255,255,0.85)", 3);
      }
      // Inner lighter ocean-blue multi-sport infield
      drawCapsule(325, 350, "#5cb8f5", "#ffffff", 5);

      // Basketball court (north half of infield)
      ctx.fillStyle = "#228be6";
      ctx.fillRect(cx - 195, cy - 260, 390, 170);
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 4;
      ctx.strokeRect(cx - 195, cy - 260, 390, 170);
      ctx.beginPath();
      ctx.moveTo(cx, cy - 260); ctx.lineTo(cx, cy - 90);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy - 175, 34, 0, Math.PI * 2);
      ctx.stroke();

      // Two handball courts side by side (south half of infield)
      const drawHandballCourt = (x0, y0, cw, ch) => {
        ctx.fillStyle = "#1c7ed6";
        ctx.fillRect(x0, y0, cw, ch);
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 4;
        ctx.strokeRect(x0, y0, cw, ch);
        ctx.beginPath();
        ctx.moveTo(x0, y0 + ch / 2); ctx.lineTo(x0 + cw, y0 + ch / 2);
        ctx.stroke();
        // Goal arcs
        ctx.beginPath();
        ctx.arc(x0 + cw / 2, y0, cw * 0.34, 0, Math.PI);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x0 + cw / 2, y0 + ch, cw * 0.34, Math.PI, Math.PI * 2);
        ctx.stroke();
      };
      drawHandballCourt(cx - 215, cy - 55, 195, 340);
      drawHandballCourt(cx + 20, cy - 55, 195, 340);
    });
  }

  function makeRainbowBannerTexture() {
    return makeCanvasTexture(1024, 300, (ctx, w, h) => {
      ctx.fillStyle = "#fffdf7";
      ctx.fillRect(0, 0, w, h);

      // 3 rainbow arcs on left (matching 402615432.png!)
      const colors = ["#2b8a3e", "#e03131", "#1971c2"];
      const labels = ["健康自信", "探索創新", "尊重關懷"];
      colors.forEach((col, i) => {
        ctx.beginPath();
        ctx.arc(210, 310, 235 - i * 38, Math.PI * 1.06, Math.PI * 1.88);
        ctx.strokeStyle = col;
        ctx.lineWidth = 30;
        ctx.stroke();

        ctx.fillStyle = col;
        ctx.font = "bold 28px 'Noto Sans TC','Microsoft JhengHei',sans-serif";
        ctx.fillText(labels[i], 380 + i * 165, 245);
      });

      ctx.fillStyle = "#102a43";
      ctx.font = "900 84px 'Noto Sans TC','Microsoft JhengHei',sans-serif";
      ctx.fillText("臺中市大新國小", 370, 122);

      ctx.fillStyle = "#e8590c";
      ctx.font = "bold 34px 'Noto Sans TC','Microsoft JhengHei',sans-serif";
      ctx.fillText("大新之心 ☆ 明日之星", 380, 190);
    });
  }

  function makePlayMatTexture() {
    return makeCanvasTexture(512, 1024, (ctx, w, h) => {
      ctx.fillStyle = "#2ea8e6";
      ctx.fillRect(0, 0, w, h);
      // Cheerful yellow & coral organic circles (matches IMG_0601.jpg!)
      const blobs = [
        [140, 220, 145, "#ffd43b"],
        [370, 360, 120, "#ff922b"],
        [200, 620, 165, "#ffd43b"],
        [380, 820, 130, "#ff8787"],
        [150, 880, 95, "#74c0fc"]
      ];
      blobs.forEach(([x, y, r, c]) => {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = c;
        ctx.fill();
      });
    });
  }

  function build(scene) {
    const colliders = []; // { minX, maxX, minZ, maxZ }
    const animated = {
      mrtTrain: null,
      mrtZ: -210,
      mrtPauseTimer: 0,
      flagMesh: null,
      clouds: [],
      handball: null,
      handballAnim: null,
      compPortals: []
    };

    const addCollider = (minX, maxX, minZ, maxZ) => {
      colliders.push({ minX, maxX, minZ, maxZ });
    };

    const addBox = (w, h, d, x, y, z, mat, castShadow = true, receiveShadow = true) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z);
      m.castShadow = castShadow;
      m.receiveShadow = receiveShadow;
      scene.add(m);
      return m;
    };

    // Helper: create a stylized lush tree (banyan, camphor, or purple blooming chinaberry 苦楝樹)
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6b4f3a, roughness: 0.9 });
    const leafMats = [
      new THREE.MeshStandardMaterial({ color: 0x37b24d, roughness: 0.85 }),
      new THREE.MeshStandardMaterial({ color: 0x2f9e44, roughness: 0.85 }),
      new THREE.MeshStandardMaterial({ color: 0x51cf66, roughness: 0.85 })
    ];
    const lilacLeafMat = new THREE.MeshStandardMaterial({ color: 0xb197fc, roughness: 0.8 });
    const rootMat = new THREE.MeshStandardMaterial({ color: 0x7c5c43, roughness: 0.95 });

    function addTree(x, z, scale = 1, type = "normal") {
      const g = new THREE.Group();
      const trunkH = 3.2 * scale;
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.28 * scale, 0.45 * scale, trunkH, 7), trunkMat);
      trunk.position.y = trunkH / 2;
      trunk.castShadow = true;
      g.add(trunk);

      const mat = type === "lilac" ? lilacLeafMat : leafMats[Math.abs(Math.floor(x + z)) % leafMats.length];
      const blobs = type === "banyan"
        ? [[0, 4.4, 0, 2.9], [-1.7, 3.9, 1.0, 2.1], [1.7, 4.0, -0.9, 2.1], [0.6, 5.2, 1.1, 1.9]]
        : [[0, 4.2, 0, 2.1], [-1.0, 3.7, 0.6, 1.4], [1.0, 3.8, -0.5, 1.4]];

      blobs.forEach(([bx, by, bz, r]) => {
        const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(r * scale, 1), mat);
        crown.position.set(bx * scale, by * scale, bz * scale);
        crown.castShadow = true;
        crown.receiveShadow = true;
        g.add(crown);
      });

      // Banyan hanging aerial roots (大新操場旁老榕樹特色!)
      if (type === "banyan") {
        for (let i = 0; i < 4; i++) {
          const ang = (i / 4) * Math.PI * 2 + 0.5;
          const root = new THREE.Mesh(new THREE.CylinderGeometry(0.05 * scale, 0.04 * scale, 2.8 * scale, 5), rootMat);
          root.position.set(Math.cos(ang) * 1.4 * scale, 2.0 * scale, Math.sin(ang) * 1.4 * scale);
          g.add(root);
        }
      }
      g.position.set(x, 0, z);
      scene.add(g);
    }

    // ---------------------------------------------------------
    // 1. BASE URBAN GROUND & ROADS (真實四面街道)
    // ---------------------------------------------------------
    const baseGround = new THREE.Mesh(
      new THREE.PlaneGeometry(820, 720),
      new THREE.MeshStandardMaterial({ color: 0xcbe0c5, roughness: 0.95 })
    );
    baseGround.rotation.x = -Math.PI / 2;
    baseGround.position.set(-80, -0.08, 0);
    baseGround.receiveShadow = true;
    scene.add(baseGround);

    // Asphalt roads
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x495057, roughness: 0.9 });
    const lineMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const yellowLineMat = new THREE.MeshBasicMaterial({ color: 0xffd43b });
    const sidewalkMat = new THREE.MeshStandardMaterial({ color: 0xd8dee4, roughness: 0.88 });

    // 西：文心路一段 (x = -77, wide 30m arterial avenue)
    addBox(30, 0.08, 480, -77, -0.02, -10, roadMat, false, true);
    addBox(0.5, 0.09, 480, -77, -0.01, -10, yellowLineMat, false, false);
    // 北：向上路一段/二段 (z = -105, wide 22m)
    addBox(560, 0.08, 22, -100, -0.02, -105, roadMat, false, true);
    addBox(560, 0.09, 0.45, -100, -0.01, -105, yellowLineMat, false, false);
    // 東：大英西二街 (x = +62, 10m)
    addBox(10, 0.08, 260, 62, -0.02, 0, roadMat, false, true);
    // 南：向上南路一段 (z = +104, 14m)
    addBox(190, 0.08, 14, -2, -0.02, 104, roadMat, false, true);

    // Zebra Crosswalks connecting school gate & MRT / Wenxin Forest Park
    [0, 32, -92].forEach((cz) => {
      for (let s = -4; s <= 4; s++) {
        addBox(24, 0.1, 1.1, -77, 0.0, cz + s * 2.0, lineMat, false, false);
      }
    });
    // Crosswalk across Xiangshang Rd toward IKEA
    for (let s = -3; s <= 3; s++) {
      addBox(1.1, 0.1, 18, -110 + s * 2.1, 0.0, -105, lineMat, false, false);
    }

    // ---------------------------------------------------------
    // 2. DAXIN CAMPUS GROUNDS & PERIMETER FENCE (108.5m x 185.5m)
    // ---------------------------------------------------------
    const campusPad = new THREE.Mesh(
      new THREE.BoxGeometry(108.5, 0.18, 185.5),
      new THREE.MeshStandardMaterial({ color: 0xefe7d6, roughness: 0.9 })
    );
    campusPad.position.set(0, -0.04, 0);
    campusPad.receiveShadow = true;
    scene.add(campusPad);

    // Sidewalk strip along Wenxin Rd (大門人行道)
    addBox(7.5, 0.14, 188, -58.2, 0.0, 0, sidewalkMat, false, true);

    // Low perimeter wall with open gates
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xf4efe6, roughness: 0.85 });
    const railTopMat = new THREE.MeshStandardMaterial({ color: 0x63b58f, roughness: 0.6 });
    const addFence = (x1, z1, x2, z2) => {
      const len = Math.hypot(x2 - x1, z2 - z1);
      const mx = (x1 + x2) / 2, mz = (z1 + z2) / 2;
      const isHoriz = Math.abs(x2 - x1) > Math.abs(z2 - z1);
      const w = isHoriz ? len : 0.6;
      const d = isHoriz ? 0.6 : len;
      addBox(w, 1.35, d, mx, 0.72, mz, wallMat);
      addBox(w + 0.08, 0.18, d + 0.08, mx, 1.48, mz, railTopMat);
    };
    // West wall with wide front gate opening (z: -11..+11)
    addFence(-54.4, -92.5, -54.4, -11);
    addFence(-54.4, 11, -54.4, 92.5);
    // North wall with 右側門 opening (x: -10..+2)
    addFence(-54.4, -92.5, -10, -92.5);
    addFence(2, -92.5, 53.8, -92.5);
    // East wall with 中後門 opening (z: -56..-45)
    addFence(53.8, -92.5, 53.8, -56);
    addFence(53.8, -45, 53.8, 92.5);
    // South wall
    addFence(-54.4, 92.5, 53.8, 92.5);

    // ---------------------------------------------------------
    // 3. FRONT GATE (文心路正門) + 彩虹願景牆 + 聰勤門
    // ---------------------------------------------------------
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0xf7efe0, roughness: 0.75 });
    const mintAccent = new THREE.MeshStandardMaterial({ color: 0x52b788, roughness: 0.55 });
    const coralAccent = new THREE.MeshStandardMaterial({ color: 0xee9b86, roughness: 0.6 });
    const roofCapMat = new THREE.MeshStandardMaterial({ color: 0xe6dec8, roughness: 0.85 });

    // Gate pillars & sign archway
    addBox(1.8, 5.2, 1.8, -54.4, 2.6, -10.5, pillarMat);
    addBox(1.8, 5.2, 1.8, -54.4, 2.6, 10.5, pillarMat);
    addBox(1.5, 1.4, 22.8, -54.4, 5.4, 0, mintAccent);

    // School sign plaque facing West (文心路)
    const gateSignTex = makeSignTexture("臺中市南屯區大新國民小學", "DA-SHIN ELEMENTARY SCHOOL ・ 文心路一段280號", "#fffdf7", "#102a43", "#2b8a3e");
    const gateSign = new THREE.Mesh(
      new THREE.PlaneGeometry(18.5, 3.6),
      new THREE.MeshBasicMaterial({ map: gateSignTex, side: THREE.DoubleSide })
    );
    gateSign.position.set(-55.25, 5.7, 0);
    gateSign.rotation.y = -Math.PI / 2;
    scene.add(gateSign);

    // 傳達室 (Guardhouse)
    addBox(3.6, 3.2, 4.2, -51.8, 1.6, -13.5, pillarMat);
    addBox(4.2, 0.35, 4.8, -51.8, 3.35, -13.5, mintAccent);
    addCollider(-53.6, -50.0, -15.6, -11.4);

    // 彩虹願景主題牆 (大新之心 ☆ 明日之星)
    const rainbowTex = makeRainbowBannerTexture();
    const rainbowWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, 3.4, 11.5),
      [
        new THREE.MeshBasicMaterial({ map: rainbowTex }),
        new THREE.MeshBasicMaterial({ map: rainbowTex }),
        pillarMat, pillarMat, pillarMat, pillarMat
      ]
    );
    rainbowWall.position.set(-52.8, 1.9, 18.5);
    rainbowWall.castShadow = true;
    scene.add(rainbowWall);
    addCollider(-53.3, -52.3, 12.5, 24.5);

    // 聰勤門 (Welcome Arch in Front Courtyard)
    const archMat = new THREE.MeshStandardMaterial({ color: 0xf76707, roughness: 0.5 });
    const archGold = new THREE.MeshStandardMaterial({ color: 0xffd43b, roughness: 0.45 });
    addBox(0.9, 4.4, 0.9, -46.8, 2.2, -4.6, archMat);
    addBox(0.9, 4.4, 0.9, -46.8, 2.2, 4.6, archMat);
    addBox(1.1, 1.2, 10.6, -46.8, 4.6, 0, archGold);
    const congTex = makeSignTexture("聰  勤  門", "健康自信 ・ 探索創新 ・ 尊重關懷", "#fff9db", "#c92a2a", "#f59f00");
    const congSign = new THREE.Mesh(
      new THREE.PlaneGeometry(8.8, 2.1),
      new THREE.MeshBasicMaterial({ map: congTex, side: THREE.DoubleSide })
    );
    congSign.position.set(-47.4, 4.7, 0);
    congSign.rotation.y = -Math.PI / 2;
    scene.add(congSign);

    // ---------------------------------------------------------
    // 4. FOUR MAIN CAMPUS BUILDINGS (A棟、B棟、C棟、D棟＋天橋)
    // ---------------------------------------------------------
    const facade5F = makeFacadeTexture(5, 8, "school");
    const facade4F = makeFacadeTexture(4, 4, "school");
    const facadeHall = makeFacadeTexture(2, 6, "hall");

    function createBuildingBlock(w, h, d, x, z, floors, variant, addCollision = true) {
      const repeatX = Math.max(1, Math.round(w / 24));
      const repeatZ = Math.max(1, Math.round(d / 24));
      const texX = (variant === "hall" ? facadeHall : facade5F).clone();
      texX.needsUpdate = true;
      texX.repeat.set(repeatX, 1);
      const texZ = (variant === "hall" ? facadeHall : facade5F).clone();
      texZ.needsUpdate = true;
      texZ.repeat.set(repeatZ, 1);

      const matX = new THREE.MeshStandardMaterial({ map: texX, roughness: 0.72 });
      const matZ = new THREE.MeshStandardMaterial({ map: texZ, roughness: 0.72 });
      const mats = [matZ, matZ, roofCapMat, roofCapMat, matX, matX];

      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mats);
      mesh.position.set(x, h / 2, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      scene.add(mesh);

      // Rooftop parapet trim
      addBox(w + 0.5, 0.7, d + 0.5, x, h + 0.35, z, variant === "hall" ? coralAccent : mintAccent);

      if (addCollision) {
        addCollider(x - w / 2 - 0.3, x + w / 2 + 0.3, z - d / 2 - 0.3, z + d / 2 + 0.3);
      }
      return mesh;
    }

    // === A 棟：文心樓 (5F, 18.5m) with open 1F 穿堂一 (z: -6..+6) ===
    createBuildingBlock(19, 18.5, 37, -29.5, -24.5, 5, "school", true); // North section
    createBuildingBlock(19, 18.5, 37, -29.5, 24.5, 5, "school", true);  // South section
    // Upper floors 2F–5F spanning over 穿堂一 (walk-through archway!)
    const bridgeOverFoyer = new THREE.Mesh(
      new THREE.BoxGeometry(19, 14.3, 12.2),
      new THREE.MeshStandardMaterial({ map: facade4F, roughness: 0.72 })
    );
    bridgeOverFoyer.position.set(-29.5, 4.2 + 14.3 / 2, 0);
    bridgeOverFoyer.castShadow = true;
    bridgeOverFoyer.receiveShadow = true;
    scene.add(bridgeOverFoyer);
    addBox(19.5, 0.7, 12.6, -29.5, 18.85, 0, mintAccent);

    // Breezeway columns in 穿堂一
    [[-37, -4.5], [-37, 4.5], [-22, -4.5], [-22, 4.5]].forEach(([cx, cz]) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 4.2, 10), pillarMat);
      col.position.set(cx, 2.1, cz);
      col.castShadow = true;
      scene.add(col);
    });

    // Signature curved salmon-pink staircase towers on A棟 (考據自 IMG_0563.jpg)
    [[-19.6, -10], [-19.6, 12], [-39.4, -22], [-39.4, 22]].forEach(([sx, sz]) => {
      const stair = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 18.8, 16), coralAccent);
      stair.position.set(sx, 9.4, sz);
      stair.castShadow = true;
      scene.add(stair);
    });

    // 司令台 (Podium facing 藍海操場, East side of A棟, with blue-yellow striped awning!)
    addBox(5.2, 1.3, 16, -17.4, 0.65, 24, pillarMat);
    addBox(1.4, 0.6, 10, -14.2, 0.3, 24, pillarMat); // Steps
    const awningTex = makeCanvasTexture(256, 64, (ctx, w, h) => {
      for (let i = 0; i < 8; i++) {
        ctx.fillStyle = i % 2 === 0 ? "#1c7ed6" : "#ffd43b";
        ctx.fillRect(i * (w / 8), 0, w / 8, h);
      }
    });
    const awning = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 0.35, 16.6),
      new THREE.MeshStandardMaterial({ map: awningTex, roughness: 0.6 })
    );
    awning.position.set(-17.2, 4.8, 24);
    awning.rotation.z = -0.14;
    awning.castShadow = true;
    scene.add(awning);
    addCollider(-20, -14.8, 16, 32);

    // Flagpole & waving flag beside 司令台
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 12, 8), new THREE.MeshStandardMaterial({ color: 0xe9ecef, metalness: 0.6 }));
    pole.position.set(-14.5, 6, 14);
    scene.add(pole);
    const flagTex = makeCanvasTexture(256, 160, (ctx, w, h) => {
      ctx.fillStyle = "#ffe033";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#1c7ed6";
      ctx.fillRect(0, 0, w, 26);
      ctx.fillStyle = "#2b8a3e";
      ctx.fillRect(0, h - 26, w, 26);
      ctx.fillStyle = "#c92a2a";
      ctx.font = "bold 56px 'Noto Sans TC','Microsoft JhengHei',sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText("大新國小", w / 2, h / 2);
    });
    const flagGeo = new THREE.PlaneGeometry(3.4, 2.1, 8, 4);
    const flagMesh = new THREE.Mesh(flagGeo, new THREE.MeshStandardMaterial({ map: flagTex, side: THREE.DoubleSide }));
    flagMesh.position.set(-12.8, 10.6, 14);
    scene.add(flagMesh);
    animated.flagMesh = flagMesh;

    // === C 棟：北側教學樓 (5F, 18.5m, 鄰向上路一段) ===
    createBuildingBlock(44, 18.5, 16, -27, -77, 5, "school", true);
    // Connector between C棟 & A棟 + 大露台 (2F terrace)
    createBuildingBlock(13, 18.5, 25, -35.5, -56.5, 5, "school", true);
    addBox(12, 4.2, 16, -23, 2.1, -61, pillarMat); // Terrace deck
    addCollider(-29, -17, -69, -53);

    // === B 棟：東北回字教學樓 (5F, 18.5m, 圍繞太陽/月亮中庭廣場) ===
    createBuildingBlock(45, 18.5, 15, 18.5, -76.5, 5, "school", true); // North wing
    // Rooftop 5F 空中遊戲場 colorful safety fences on B棟北翼
    addBox(22, 1.5, 0.3, 18, 19.8, -70, new THREE.MeshStandardMaterial({ color: 0xff922b }));
    addBox(22, 1.5, 0.3, 18, 19.8, -82, new THREE.MeshStandardMaterial({ color: 0x339af0 }));

    // East wing with open 1F 穿堂二 (z: -56..-46)
    createBuildingBlock(13, 18.5, 13, 34.5, -62.5, 5, "school", true);
    createBuildingBlock(13, 18.5, 16, 34.5, -38, 5, "school", true);
    const eastBridge = new THREE.Mesh(
      new THREE.BoxGeometry(13, 14.3, 10.5),
      new THREE.MeshStandardMaterial({ map: facade4F, roughness: 0.72 })
    );
    eastBridge.position.set(34.5, 4.2 + 14.3 / 2, -51);
    eastBridge.castShadow = true;
    scene.add(eastBridge);
    addBox(13.5, 0.7, 10.8, 34.5, 18.85, -51, mintAccent);

    // South wing of B棟 (with wide open portal to courtyard at x: 3..13)
    createBuildingBlock(16, 18.5, 13, 22, -36.5, 5, "school", true);
    createBuildingBlock(12, 18.5, 13, -7, -36.5, 5, "school", true);
    const southPortalUpper = new THREE.Mesh(
      new THREE.BoxGeometry(15.5, 14.3, 13),
      new THREE.MeshStandardMaterial({ map: facade4F, roughness: 0.72 })
    );
    southPortalUpper.position.set(6.5, 4.2 + 14.3 / 2, -36.5);
    southPortalUpper.castShadow = true;
    scene.add(southPortalUpper);
    addBox(16, 0.7, 13.5, 6.5, 18.85, -36.5, mintAccent);

    // 太陽廣場 & 月亮廣場 (B棟中央中庭 x: -12..+26, z: -67..-45)
    const sunDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(8.5, 8.5, 0.14, 36),
      new THREE.MeshStandardMaterial({ map: makeSunMosaicTexture(), roughness: 0.85 })
    );
    sunDisc.position.set(8, 0.05, -56);
    sunDisc.receiveShadow = true;
    scene.add(sunDisc);

    // 月亮銅雕造景 (Crescent Moon bronze sculpture)
    const bronzeMat = new THREE.MeshStandardMaterial({ color: 0xb08943, metalness: 0.65, roughness: 0.32 });
    const moonPedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.8, 0.9, 16), pillarMat);
    moonPedestal.position.set(-4, 0.45, -56);
    scene.add(moonPedestal);
    const moonArc = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.32, 12, 24, Math.PI * 1.35), bronzeMat);
    moonArc.position.set(-4, 2.3, -56);
    moonArc.rotation.z = 0.6;
    moonArc.castShadow = true;
    scene.add(moonArc);

    // === D 棟：大新館 (2F 挑高 14.5m, SW 角，1F 演奏廳 B5-1 主場！) ===
    createBuildingBlock(40, 14.2, 35, -33, 66.5, 2, "hall", true);
    // Curved acoustic auditorium roof dome
    const hallRoof = new THREE.Mesh(
      new THREE.CylinderGeometry(17, 17, 38, 20, 1, false, 0, Math.PI),
      new THREE.MeshStandardMaterial({ color: 0xd9c5a7, roughness: 0.65 })
    );
    hallRoof.rotation.z = Math.PI / 2;
    hallRoof.scale.set(0.24, 1, 1);
    hallRoof.position.set(-33, 14.4, 66.5);
    hallRoof.castShadow = true;
    scene.add(hallRoof);

    // Grand Auditorium Entrance & Glowing B5-1 Banner facing East (x = -12.6, z = 62)
    addBox(3.2, 0.25, 10, -11.5, 0.14, 62, new THREE.MeshStandardMaterial({ color: 0xc92a2a, roughness: 0.8 }), false, true); // Red welcome carpet!
    const b51Tex = makeSignTexture("B5-1 生成式AI融入教學工作坊", "大新館 1F 演奏廳 (D006) ・ 歡迎與 e度小精靈對話！", "#2b1c50", "#ffffff", "#ffd43b");
    const b51Banner = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 4.2),
      new THREE.MeshBasicMaterial({ map: b51Tex, side: THREE.DoubleSide })
    );
    b51Banner.position.set(-12.7, 7.2, 66.5);
    b51Banner.rotation.y = Math.PI / 2;
    scene.add(b51Banner);

    // === A 棟 — D 棟 2F 連通天橋 (walkable underneath!) ===
    const skybridgeMat = new THREE.MeshStandardMaterial({ color: 0x74c0fc, transparent: true, opacity: 0.72, roughness: 0.2 });
    addBox(12.8, 0.6, 6.2, -25.5, 4.5, 46.2, pillarMat);
    addBox(12.8, 0.5, 6.2, -25.5, 8.2, 46.2, mintAccent);
    addBox(0.3, 3.2, 6.2, -31.8, 6.3, 46.2, skybridgeMat);
    addBox(0.3, 3.2, 6.2, -19.2, 6.3, 46.2, skybridgeMat);

    // === A 棟南翼西側（左前庭）：三間可進入的電腦教室（A201 / A202 / A301）===
    const compBannerTex = makeSignTexture("B5-1 研習實作主場：三間電腦教室", "電腦教室一(A201・2F)｜二(A202・2F)｜三(A301・3F) ・ Google Meet 同步", "#087f5b", "#ffffff", "#ffe066");
    const compBanner = new THREE.Mesh(
      new THREE.PlaneGeometry(24, 3.8),
      new THREE.MeshBasicMaterial({ map: compBannerTex, side: THREE.DoubleSide })
    );
    compBanner.position.set(-39.6, 7.6, 23);
    compBanner.rotation.y = -Math.PI / 2;
    scene.add(compBanner);

    const portalFrameMat = new THREE.MeshStandardMaterial({ color: 0x0ca678, emissive: 0x087f5b, emissiveIntensity: 0.25, roughness: 0.35 });
    const portalGlassMat = new THREE.MeshBasicMaterial({ color: 0x66d9e8, transparent: true, opacity: 0.42, side: THREE.DoubleSide });
    const compRoomsCfg = (window.CAMPUS_DATA && window.CAMPUS_DATA.computerRooms) || [];
    compRoomsCfg.forEach((rm) => {
      const pg = new THREE.Group();
      pg.position.set(rm.pos.x, 0, rm.pos.z);

      // Glowing doorway arch right against A棟 west wall (x ≈ -39.5)
      const postN = new THREE.Mesh(new THREE.BoxGeometry(0.45, 3.6, 0.45), portalFrameMat);
      postN.position.set(0.6, 1.8, -1.9);
      const postS = postN.clone();
      postS.position.z = 1.9;
      const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.5, 4.3), portalFrameMat);
      topBar.position.set(0.6, 3.65, 0);
      const glass = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.3), portalGlassMat);
      glass.position.set(0.65, 1.7, 0);
      glass.rotation.y = -Math.PI / 2;

      // Room nameplate above door
      const doorSignTex = makeSignTexture(`${rm.name} (${rm.code})`, "走進即可開啟 Padlet", "#0b7285", "#ffffff", "#63e6be");
      const doorSign = new THREE.Mesh(
        new THREE.PlaneGeometry(4.2, 1.15),
        new THREE.MeshBasicMaterial({ map: doorSignTex, side: THREE.DoubleSide })
      );
      doorSign.position.set(0.28, 4.45, 0);
      doorSign.rotation.y = -Math.PI / 2;

      // Pulsing ground entry pad
      const entryRing = new THREE.Mesh(
        new THREE.RingGeometry(1.15, 1.65, 28),
        new THREE.MeshBasicMaterial({ color: 0x20c997, side: THREE.DoubleSide, transparent: true, opacity: 0.78 })
      );
      entryRing.rotation.x = -Math.PI / 2;
      entryRing.position.set(-1.3, 0.12, 0);

      const innerPad = new THREE.Mesh(
        new THREE.CircleGeometry(1.15, 24),
        new THREE.MeshBasicMaterial({ color: 0x63e6be, side: THREE.DoubleSide, transparent: true, opacity: 0.28 })
      );
      innerPad.rotation.x = -Math.PI / 2;
      innerPad.position.set(-1.3, 0.11, 0);

      pg.add(postN, postS, topBar, glass, doorSign, entryRing, innerPad);
      scene.add(pg);
      animated.compPortals.push({ room: rm, group: pg, ring: entryRing });
    });

    // Guided light-dot path on the ground from D棟演奏廳 -> under skybridge -> A棟三間電腦教室
    const guideDotMat = new THREE.MeshBasicMaterial({ color: 0xffd43b, side: THREE.DoubleSide, transparent: true, opacity: 0.85 });
    const guidePts = [
      [-12, 56], [-15, 51], [-21, 46.5], [-28, 46.5], [-36, 46.5],
      [-43.5, 45], [-44, 39], [-44, 33], [-44, 28], [-44, 23], [-44, 18], [-44, 13]
    ];
    guidePts.forEach(([gx, gz]) => {
      const dot = new THREE.Mesh(new THREE.CircleGeometry(0.55, 14), guideDotMat);
      dot.rotation.x = -Math.PI / 2;
      dot.position.set(gx, 0.12, gz);
      scene.add(dot);
    });

    // ---------------------------------------------------------
    // 5. 藍海操場 (SKY-BLUE PU TRACK + HANDBALL & BASKETBALL + 沙坑)
    // ---------------------------------------------------------
    const trackMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(46, 92),
      new THREE.MeshStandardMaterial({ map: makeTrackTexture(), roughness: 0.82 })
    );
    trackMesh.rotation.x = -Math.PI / 2;
    trackMesh.position.set(16, 0.08, 32);
    trackMesh.receiveShadow = true;
    scene.add(trackMesh);

    // 2 Basketball Hoops (North infield)
    const hoopPoleMat = new THREE.MeshStandardMaterial({ color: 0x1864ab, metalness: 0.4 });
    const boardMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 });
    const rimMat = new THREE.MeshStandardMaterial({ color: 0xf76707, metalness: 0.5 });
    [[7.5, 16, 1], [24.5, 16, -1]].forEach(([hx, hz, dir]) => {
      addBox(0.3, 3.6, 0.3, hx, 1.8, hz, hoopPoleMat);
      addBox(0.16, 1.2, 1.8, hx + dir * 0.6, 3.4, hz, boardMat);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.05, 8, 16), rimMat);
      rim.rotation.x = Math.PI / 2;
      rim.position.set(hx + dir * 1.0, 3.05, hz);
      scene.add(rim);
    });

    // 4 Red-and-White Striped Handball Goals (大新世界冠軍手球隊主場！)
    const goalTex = makeCanvasTexture(128, 32, (ctx, w, h) => {
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = i % 2 === 0 ? "#e03131" : "#ffffff";
        ctx.fillRect(i * (w / 6), 0, w / 6, h);
      }
    });
    const goalMat = new THREE.MeshStandardMaterial({ map: goalTex });
    const netMat = new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.55 });
    function addHandballGoal(gx, gz, facingSouth) {
      const g = new THREE.Group();
      const postL = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 2.2, 8), goalMat);
      postL.position.set(-1.6, 1.1, 0);
      const postR = postL.clone(); postR.position.x = 1.6;
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 3.3, 8), goalMat);
      bar.rotation.z = Math.PI / 2; bar.position.set(0, 2.2, 0);
      const net = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.2, 1.1), netMat);
      net.position.set(0, 1.1, facingSouth ? -0.55 : 0.55);
      g.add(postL, postR, bar, net);
      g.position.set(gx, 0.08, gz);
      scene.add(g);
    }
    addHandballGoal(10.5, 28, true);
    addHandballGoal(10.5, 58, false);
    addHandballGoal(21.5, 28, true);
    addHandballGoal(21.5, 58, false);

    // Interactive 3D Handball right in front of Captain Xiao-Kai!
    const handball = new THREE.Mesh(
      new THREE.SphereGeometry(0.32, 16, 16),
      new THREE.MeshStandardMaterial({ color: 0xff922b, roughness: 0.4 })
    );
    handball.position.set(10.5, 0.42, 34);
    handball.castShadow = true;
    scene.add(handball);
    animated.handball = handball;

    // 沙坑 (Sandbox at south edge of track)
    addBox(18, 0.35, 7, 16, 0.16, 84, new THREE.MeshStandardMaterial({ color: 0xc08a52, roughness: 0.9 }));
    addBox(16.8, 0.38, 5.8, 16, 0.18, 84, new THREE.MeshStandardMaterial({ color: 0xf3d9a4, roughness: 0.98 }), false, true);

    // ---------------------------------------------------------
    // 6. 「世界村」共融遊戲場 (East edge under big banyan trees!)
    // ---------------------------------------------------------
    const playMatMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(13.5, 62),
      new THREE.MeshStandardMaterial({ map: makePlayMatTexture(), roughness: 0.85 })
    );
    playMatMesh.rotation.x = -Math.PI / 2;
    playMatMesh.position.set(45.5, 0.09, 24);
    playMatMesh.receiveShadow = true;
    scene.add(playMatMesh);

    // Wooden 5-Window Treehouse + Golden Terrazzo Wide Slide + Sky-Blue Wave Railings
    const woodMat = new THREE.MeshStandardMaterial({ color: 0xc68b59, roughness: 0.82 });
    const darkWood = new THREE.MeshStandardMaterial({ color: 0x7f4f24, roughness: 0.9 });
    const skyRailMat = new THREE.MeshStandardMaterial({ color: 0x228be6, roughness: 0.35, metalness: 0.25 });
    const goldSlideMat = new THREE.MeshStandardMaterial({ color: 0xf59f00, roughness: 0.3, metalness: 0.15 });

    // Treehouse deck & 4 support posts (x: 46, z: 8)
    [[43.8, 5.8], [48.2, 5.8], [43.8, 10.2], [48.2, 10.2]].forEach(([px, pz]) => {
      addBox(0.35, 2.6, 0.35, px, 1.3, pz, darkWood);
    });
    addBox(5.2, 0.35, 5.2, 46, 2.6, 8, woodMat);
    // Wooden cabin walls + roof
    addBox(4.2, 2.7, 4.2, 46, 4.0, 8, woodMat);
    const roofPyr = new THREE.Mesh(new THREE.ConeGeometry(3.7, 1.8, 4), darkWood);
    roofPyr.rotation.y = Math.PI / 4;
    roofPyr.position.set(46, 6.2, 8);
    roofPyr.castShadow = true;
    scene.add(roofPyr);
    // 5 square peek-a-boo windows (考據自 IMG_0362.jpg)
    [[-1.2, 4.3], [0, 4.5], [1.2, 4.3], [-0.6, 3.3], [0.7, 3.3]].forEach(([wz, wy]) => {
      addBox(0.2, 0.55, 0.55, 43.85, wy, 8 + wz, new THREE.MeshStandardMaterial({ color: 0x2b2d42 }));
    });
    // Wide golden-yellow slide descending south from deck!
    const slide = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.28, 6.4), goldSlideMat);
    slide.position.set(46, 1.5, 13.3);
    slide.rotation.x = 0.4;
    slide.castShadow = true;
    scene.add(slide);
    // Sky-blue tubular bridge railings
    addBox(0.18, 1.1, 6.2, 44.5, 2.1, 13.3, skyRailMat);
    addBox(0.18, 1.1, 6.2, 47.5, 2.1, 13.3, skyRailMat);
    addCollider(43.5, 48.5, 5.5, 10.5);

    // 「世界村｜法國 巴黎 9825km」航空距離指標牌 (考據自 IMG_0606.jpg!)
    addBox(0.25, 4.8, 0.25, 43.2, 2.4, 15.8, skyRailMat);
    const parisTex = makeSignTexture("世界村 ✈ 法國 巴黎 9825km", "大新手球隊曾遠征歐洲勇奪世界冠軍！", "#1971c2", "#ffffff", "#ffd43b");
    const parisSign = new THREE.Mesh(
      new THREE.PlaneGeometry(4.6, 1.4),
      new THREE.MeshBasicMaterial({ map: parisTex, side: THREE.DoubleSide })
    );
    parisSign.position.set(43.2, 4.4, 15.8);
    parisSign.rotation.y = -Math.PI / 2 + 0.3;
    scene.add(parisSign);

    // Green artificial-grass climbing mound (考據自 IMG_0588.jpg)
    const grassMoundMat = new THREE.MeshStandardMaterial({ color: 0x40c057, roughness: 0.92 });
    const hill1 = new THREE.Mesh(new THREE.ConeGeometry(3.2, 2.5, 14), grassMoundMat);
    hill1.position.set(46, 1.25, 29);
    hill1.castShadow = true;
    scene.add(hill1);
    // Yellow-arched tunnel mound (考據自 IMG_0420.jpg)
    const hill2 = new THREE.Mesh(new THREE.SphereGeometry(3.1, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), grassMoundMat);
    hill2.position.set(46, 0.08, 39);
    hill2.scale.set(1, 0.8, 1.25);
    hill2.castShadow = true;
    scene.add(hill2);
    const tunnelArch = new THREE.Mesh(
      new THREE.TorusGeometry(1.15, 0.22, 10, 18, Math.PI),
      new THREE.MeshStandardMaterial({ color: 0xffd43b })
    );
    tunnelArch.position.set(43.2, 0.25, 39);
    tunnelArch.rotation.y = Math.PI / 2;
    scene.add(tunnelArch);

    // Sky-blue swing frame (考據自 IMG_0601.jpg)
    addBox(0.22, 3.6, 0.22, 44.5, 1.8, 47, skyRailMat);
    addBox(0.22, 3.6, 0.22, 44.5, 1.8, 52.5, skyRailMat);
    addBox(0.22, 0.24, 5.8, 44.5, 3.6, 49.75, skyRailMat);

    // Lush Banyan Trees shading playground & campus edges
    [
      [49, 2], [50, 18], [49.5, 34], [50, 48], [49, 64], [46, 78],
      [-51, -30], [-51, -48], [-51, 42], [-49, -18], [-42, -88], [-16, -89],
      [20, -89], [48, -86], [48, -68], [48, -22], [-4, 88], [32, 88],
      [22, -52], [18, -61]
    ].forEach(([tx, tz], idx) => addTree(tx, tz, idx < 6 ? 1.45 : 1.05, idx < 6 ? "banyan" : "normal"));

    // ---------------------------------------------------------
    // 7. 臺中捷運綠線高架軌道 ＋ 捷運文心森林公園站 ＋ 動態電聯車
    // ---------------------------------------------------------
    const concreteMat = new THREE.MeshStandardMaterial({ color: 0xcfd6dc, roughness: 0.85 });
    const mrtGreenMat = new THREE.MeshStandardMaterial({ color: 0x2b8a3e, roughness: 0.45 });
    const mrtGlassMat = new THREE.MeshStandardMaterial({ color: 0x99e9f2, transparent: true, opacity: 0.65, roughness: 0.15 });

    // Elevated Viaduct Deck (x = -77, y = 9.0)
    addBox(9.2, 1.3, 460, -77, 8.8, -10, concreteMat);
    addBox(0.45, 1.1, 460, -81.4, 9.9, -10, mrtGreenMat);
    addBox(0.45, 1.1, 460, -72.6, 9.9, -10, mrtGreenMat);
    // Concrete T-piers every 30m
    for (let pz = -210; pz <= 200; pz += 32) {
      addBox(2.2, 8.5, 2.2, -77, 4.25, pz, concreteMat);
      addBox(7.8, 1.0, 2.4, -77, 7.9, pz, concreteMat);
    }

    // 捷運文心森林公園站 (G10a) — right outside SW corner of school!
    addBox(18.5, 6.2, 58, -77, 12.6, 48, mrtGlassMat);
    // Curved sleek roof canopy
    const stationRoof = new THREE.Mesh(
      new THREE.CylinderGeometry(11, 11, 62, 18, 1, false, 0, Math.PI),
      new THREE.MeshStandardMaterial({ color: 0xf1f3f5, roughness: 0.4 })
    );
    stationRoof.rotation.z = Math.PI / 2;
    stationRoof.scale.set(0.28, 1, 1);
    stationRoof.position.set(-77, 15.6, 48);
    stationRoof.castShadow = true;
    scene.add(stationRoof);

    // MRT Station Park-side Entrance Pavilion (x = -96, z = 64)
    addBox(12, 5.2, 18, -96, 2.6, 64, concreteMat);
    addBox(13, 0.8, 19, -96, 5.5, 64, mrtGreenMat);
    addCollider(-102, -90, 55, 73);

    const mrtSignTex = makeSignTexture("臺中捷運・文心森林公園站", "G10a Wenxin Forest Park Station", "#2b8a3e", "#ffffff", "#b2f2bb");
    const mrtSign = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 3.2),
      new THREE.MeshBasicMaterial({ map: mrtSignTex, side: THREE.DoubleSide })
    );
    mrtSign.position.set(-67.5, 13.8, 48);
    mrtSign.rotation.y = Math.PI / 2;
    scene.add(mrtSign);

    // Animated Taichung MRT Green Line Train (2-car sleek electric train!)
    const mrtTrain = new THREE.Group();
    const trainWhite = new THREE.MeshStandardMaterial({ color: 0xf8f9fa, roughness: 0.3, metalness: 0.15 });
    const trainGreen = new THREE.MeshStandardMaterial({ color: 0x37b24d, roughness: 0.35 });
    const trainWin = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.2 });
    [-10.5, 10.5].forEach((cz) => {
      const car = new THREE.Mesh(new THREE.BoxGeometry(3.2, 3.1, 19.5), trainWhite);
      car.position.set(0, 1.55, cz);
      car.castShadow = true;
      mrtTrain.add(car);
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(3.32, 0.72, 19.6), trainGreen);
      stripe.position.set(0, 0.85, cz);
      mrtTrain.add(stripe);
      const winBand = new THREE.Mesh(new THREE.BoxGeometry(3.28, 1.1, 16.5), trainWin);
      winBand.position.set(0, 2.0, cz);
      mrtTrain.add(winBand);
    });
    // Headlights
    const headlight = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.35, 0.2), new THREE.MeshBasicMaterial({ color: 0xfff3bf }));
    headlight.position.set(0, 1.1, 20.4);
    mrtTrain.add(headlight);
    mrtTrain.position.set(-74.8, 9.6, -180);
    scene.add(mrtTrain);
    animated.mrtTrain = mrtTrain;

    // ---------------------------------------------------------
    // 8. 文心森林公園 (8.88 公頃) ＋ 圓滿戶外劇場 ＋ 12感官 ＋ TAICHUNG大字
    // ---------------------------------------------------------
    const parkLawn = new THREE.Mesh(
      new THREE.BoxGeometry(195, 0.2, 260),
      new THREE.MeshStandardMaterial({ color: 0x74c67a, roughness: 0.95 })
    );
    parkLawn.position.set(-194, -0.02, 38);
    parkLawn.receiveShadow = true;
    scene.add(parkLawn);

    // Park curved pedestrian promenade
    const parkPathMat = new THREE.MeshStandardMaterial({ color: 0xe6dec8, roughness: 0.9 });
    addBox(6, 0.14, 240, -106, 0.04, 38, parkPathMat, false, true);
    addBox(160, 0.14, 6, -180, 0.04, 22, parkPathMat, false, true);

    // 🎪 圓滿戶外劇場 (Fulfillment Amphitheatre, center x: -172, z: -16)
    const amphX = -172, amphZ = -16;
    // Tiered green/stone semicircular amphitheatre bowl
    const tierColors = [0x5cad64, 0x6ec074, 0x80d186, 0xe9ecef];
    [40, 33, 26, 18].forEach((r, idx) => {
      const ring = new THREE.Mesh(
        new THREE.CylinderGeometry(r, r + 2.5, 1.2 + (3 - idx) * 1.1, 32),
        new THREE.MeshStandardMaterial({ color: tierColors[idx], roughness: 0.85 })
      );
      ring.position.set(amphX, (1.2 + (3 - idx) * 1.1) / 2, amphZ);
      ring.receiveShadow = true;
      scene.add(ring);
    });
    // Iconic soaring white tension-membrane canopy (白色大型張力膜頂天幕！)
    const canopyMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.35,
      side: THREE.DoubleSide
    });
    for (let i = 0; i < 6; i++) {
      const ang = -Math.PI * 0.45 + (i / 5) * Math.PI * 1.25;
      const sail = new THREE.Mesh(new THREE.ConeGeometry(16.5, 13, 4, 1, true), canopyMat);
      sail.position.set(amphX + Math.cos(ang) * 16, 13.5, amphZ + Math.sin(ang) * 16);
      sail.rotation.y = ang + Math.PI / 4;
      sail.scale.set(1.2, 0.72, 1.0);
      sail.castShadow = true;
      scene.add(sail);

      // Supporting steel mast
      const mast = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.42, 22, 8),
        new THREE.MeshStandardMaterial({ color: 0xdbe4ec, metalness: 0.5 })
      );
      mast.position.set(amphX + Math.cos(ang) * 24, 10.5, amphZ + Math.sin(ang) * 24);
      mast.rotation.z = Math.cos(ang) * 0.22;
      mast.rotation.x = Math.sin(ang) * 0.22;
      scene.add(mast);
    }
    addCollider(amphX - 24, amphX + 24, amphZ - 24, amphZ + 24);

    // 📸 「TAICHUNG」紅色立體打卡大字藝術 (公園東南草坪)
    const tcTex = makeSignTexture("TAICHUNG", "文心森林公園 ・ 臺中綠肺", "#e03131", "#ffffff", "#ffd43b");
    const tcSign = new THREE.Mesh(
      new THREE.BoxGeometry(16, 4.2, 1.2),
      [
        new THREE.MeshStandardMaterial({ color: 0xc92a2a }),
        new THREE.MeshStandardMaterial({ color: 0xc92a2a }),
        new THREE.MeshStandardMaterial({ color: 0xc92a2a }),
        new THREE.MeshStandardMaterial({ color: 0xc92a2a }),
        new THREE.MeshBasicMaterial({ map: tcTex }),
        new THREE.MeshBasicMaterial({ map: tcTex })
      ]
    );
    tcSign.position.set(-125, 2.2, 112);
    tcSign.rotation.y = 0.45;
    tcSign.castShadow = true;
    scene.add(tcSign);

    // ⛸️ 圓形溜冰場 (x: -145, z: 142)
    const rink = new THREE.Mesh(
      new THREE.CylinderGeometry(16, 16, 0.25, 28),
      new THREE.MeshStandardMaterial({ color: 0x74c0fc, roughness: 0.55 })
    );
    rink.position.set(-145, 0.14, 142);
    rink.receiveShadow = true;
    scene.add(rink);

    // 🛝 12感官遊戲體驗區 (細白沙坑 + 木珠溜滑梯 + 伸縮木樁, x: -222, z: 78)
    const sandPit12 = new THREE.Mesh(
      new THREE.CylinderGeometry(18, 18, 0.22, 24),
      new THREE.MeshStandardMaterial({ color: 0xf8f0dc, roughness: 0.98 })
    );
    sandPit12.position.set(-222, 0.12, 78);
    scene.add(sandPit12);
    // Wooden-bead slide tower
    addBox(4.5, 4.2, 4.5, -225, 2.1, 74, woodMat);
    const beadSlide = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.35, 7.5), new THREE.MeshStandardMaterial({ color: 0xd4a373, roughness: 0.5 }));
    beadSlide.position.set(-225, 2.0, 80);
    beadSlide.rotation.x = 0.45;
    scene.add(beadSlide);
    // Colorful stretching wooden posts (伸縮木樁)
    for (let i = 0; i < 6; i++) {
      addBox(0.6, 1.8 + (i % 3) * 0.7, 0.6, -214 + i * 1.4, 1.2, 82, i % 2 === 0 ? coralAccent : archGold);
    }

    // 🌸 苦楝樹綠廊 (沿向上路二段，春天淡紫色花雲！)
    for (let lx = -270; lx <= -108; lx += 16) {
      addTree(lx, -84, 1.25, "lilac");
    }
    // Lush park forest trees
    [
      [-115, -55], [-115, -25], [-118, 5], [-118, 45], [-115, 88],
      [-145, 55], [-170, 70], [-195, 45], [-235, 25], [-255, -25],
      [-260, -58], [-255, 65], [-250, 118], [-200, 128], [-175, 110]
    ].forEach(([tx, tz]) => addTree(tx, tz, 1.35, "normal"));

    // ---------------------------------------------------------
    // 9. IKEA 宜家家居（臺中店）— 全臺最大藍黃地標＋頂樓空中花園
    // ---------------------------------------------------------
    const ikeaBlue = new THREE.MeshStandardMaterial({ color: 0x0058a3, roughness: 0.6 });
    const ikeaYellow = new THREE.MeshStandardMaterial({ color: 0xffdb00, roughness: 0.5 });
    addBox(68, 21, 56, -235, 10.5, -158, ikeaBlue);
    addBox(69, 1.6, 57, -235, 21.2, -158, ikeaYellow);
    addCollider(-269, -201, -186, -130);

    // Giant IKEA sign facing SE toward school & park
    const ikeaTex = makeSignTexture("IKEA 臺中店", "全臺最大旗艦店 ・ 全球首座空中花園", "#0058a3", "#ffdb00", "#ffdb00");
    const ikeaSignS = new THREE.Mesh(new THREE.PlaneGeometry(34, 8.5), new THREE.MeshBasicMaterial({ map: ikeaTex }));
    ikeaSignS.position.set(-235, 13.5, -129.8);
    scene.add(ikeaSignS);
    const ikeaSignE = new THREE.Mesh(new THREE.PlaneGeometry(30, 7.5), new THREE.MeshBasicMaterial({ map: ikeaTex }));
    ikeaSignE.position.set(-200.8, 13.5, -158);
    ikeaSignE.rotation.y = Math.PI / 2;
    scene.add(ikeaSignE);

    // Rooftop IKEA 空中花園 (green grass & mini trees on roof!)
    addBox(58, 0.4, 46, -235, 21.9, -158, new THREE.MeshStandardMaterial({ color: 0x51cf66, roughness: 0.9 }));
    [[-250, -168], [-220, -168], [-250, -148], [-220, -148]].forEach(([rx, rz]) => {
      const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(2.6, 1), leafMats[0]);
      bush.position.set(rx, 24.0, rz);
      scene.add(bush);
    });

    // ---------------------------------------------------------
    // 10. NEIGHBORHOOD URBAN CONTEXT (大英西二街透天住宅 & 遠景大樓)
    // ---------------------------------------------------------
    const houseColors = [0xebe5db, 0xe2d8cc, 0xdce4ea, 0xf2e3d5];
    for (let hz = -75; hz <= 85; hz += 19) {
      const hh = 9 + (Math.abs(hz) % 5);
      const hMat = new THREE.MeshStandardMaterial({ color: houseColors[Math.abs(hz) % houseColors.length], roughness: 0.85 });
      addBox(15, hh, 14, 78, hh / 2, hz, hMat);
    }
    // North-East 大中企業大樓 & nearby buildings
    addBox(30, 32, 16, 86, 16, -78, new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.6 }));
    addBox(42, 24, 24, -14, 12, 128, new THREE.MeshStandardMaterial({ color: 0xd9cfc1, roughness: 0.8 }));
    addBox(30, 26, 20, 24, 13, -134, new THREE.MeshStandardMaterial({ color: 0xd8e2ec, roughness: 0.7 }));

    // ---------------------------------------------------------
    // 11. FLUFFY DRIFTING CLOUDS
    // ---------------------------------------------------------
    const cloudMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1.0, flatShading: true });
    for (let i = 0; i < 10; i++) {
      const cg = new THREE.Group();
      for (let b = 0; b < 4; b++) {
        const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(6 + (b % 2) * 3.5, 1), cloudMat);
        puff.position.set(b * 6 - 9, (b % 2) * 2.5, (b % 3) * 2);
        puff.scale.set(1.3, 0.72, 1.0);
        cg.add(puff);
      }
      cg.position.set(-280 + i * 68, 72 + (i % 3) * 14, -180 + (i % 4) * 110);
      scene.add(cg);
      animated.clouds.push({ mesh: cg, speed: 1.4 + (i % 3) * 0.5 });
    }

    // Trigger handball shot animation!
    function triggerHandballShot() {
      animated.handballAnim = { t: 0, active: true };
    }

    function update(dt, elapsed) {
      // Animate MRT Green Line Train (gliding smoothly, pausing at G10a station z=48)
      if (animated.mrtTrain) {
        if (animated.mrtPauseTimer > 0) {
          animated.mrtPauseTimer -= dt;
        } else {
          const prevZ = animated.mrtZ;
          animated.mrtZ += 26 * dt;
          if (prevZ < 48 && animated.mrtZ >= 48) {
            animated.mrtZ = 48;
            animated.mrtPauseTimer = 3.2; // Stop briefly at 文心森林公園站!
          }
          if (animated.mrtZ > 220) {
            animated.mrtZ = -220;
          }
          animated.mrtTrain.position.z = animated.mrtZ;
        }
      }

      // Gently wave school flag
      if (animated.flagMesh) {
        const pos = animated.flagMesh.geometry.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i);
          const wave = Math.sin(elapsed * 4.5 + x * 1.8) * 0.16 * ((x + 1.7) / 3.4);
          pos.setZ(i, wave);
        }
        pos.needsUpdate = true;
      }

      // Drift clouds
      animated.clouds.forEach((c) => {
        c.mesh.position.x += c.speed * dt;
        if (c.mesh.position.x > 340) c.mesh.position.x = -340;
      });

      // Pulse computer classroom entry rings
      animated.compPortals.forEach((p, idx) => {
        const s = 1 + Math.sin(elapsed * 3.4 + idx * 1.1) * 0.1;
        p.ring.scale.set(s, s, 1);
      });

      // Handball shot Easter egg animation (arc straight into the North handball goal!)
      if (animated.handballAnim && animated.handballAnim.active) {
        animated.handballAnim.t += dt;
        const p = Math.min(1, animated.handballAnim.t / 1.15);
        // Parabolic flight from (10.5, 0.42, 34) -> goal (10.5, 1.4, 27.6) -> bounce back
        if (p < 0.7) {
          const k = p / 0.7;
          animated.handball.position.set(10.5, 0.42 + Math.sin(k * Math.PI) * 3.1 + k * 0.9, 34 - k * 6.4);
        } else {
          const k = (p - 0.7) / 0.3;
          animated.handball.position.set(10.5, 1.32 * (1 - k) + 0.42 * k, 27.6 + k * 6.4);
        }
        if (p >= 1) {
          animated.handball.position.set(10.5, 0.42, 34);
          animated.handballAnim.active = false;
        }
      }
    }

    return {
      colliders,
      compPortals: animated.compPortals,
      update,
      triggerHandballShot
    };
  }

  return { build };
})();
