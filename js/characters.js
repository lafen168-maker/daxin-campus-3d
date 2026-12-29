// 可愛 3D 小學生主角（支援三套大新真實校服換裝）＋ 7 位特色互動 NPC 角色
window.CampusCharacters = (function () {
  function makePlaidTexture(base, stripe1, stripe2) {
    const c = document.createElement("canvas");
    c.width = 128; c.height = 128;
    const ctx = c.getContext("2d");
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = stripe1;
    for (let i = 0; i < 128; i += 32) {
      ctx.fillRect(i, 0, 10, 128);
      ctx.fillRect(0, i, 128, 10);
    }
    ctx.fillStyle = stripe2;
    for (let i = 16; i < 128; i += 32) {
      ctx.fillRect(i, 0, 4, 128);
      ctx.fillRect(0, i, 128, 4);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2, 2);
    return tex;
  }

  let _plaidTex = null;
  function getPlaidTex() {
    if (!_plaidTex) {
      _plaidTex = makePlaidTexture("#a68059", "rgba(92,58,33,0.45)", "rgba(255,245,230,0.5)");
    }
    return _plaidTex;
  }

  // 建立可愛 Q 版 3D 人物（用於主角小新與人類 NPC）
  function createChibiHuman(opts) {
    const scale = opts.scale || 1.28; // Slightly larger than 1:1 for adorable readability in 3D campus
    const root = new THREE.Group();
    const bodyGroup = new THREE.Group();
    root.add(bodyGroup);

    const skinMat = new THREE.MeshStandardMaterial({ color: 0xffe0c2, roughness: 0.7 });
    const hairMat = new THREE.MeshStandardMaterial({ color: opts.hairColor || 0x2b211a, roughness: 0.85 });
    const shirtMat = new THREE.MeshStandardMaterial({ color: opts.shirtColor || 0xffe033, roughness: 0.65 });
    const trimMat = new THREE.MeshStandardMaterial({ color: opts.trimColor || 0xff5a1f, roughness: 0.55 });
    const shortsMat = opts.plaid
      ? new THREE.MeshStandardMaterial({ map: getPlaidTex(), roughness: 0.75 })
      : new THREE.MeshStandardMaterial({ color: opts.shortsColor || 0xffe033, roughness: 0.65 });
    const shoeMat = new THREE.MeshStandardMaterial({ color: opts.shoeColor || 0x1c7ed6, roughness: 0.6 });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7 });

    // Soft contact shadow
    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(0.62, 18),
      new THREE.MeshBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.22 })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.04;
    root.add(shadow);

    // Legs (pivoted at hip)
    const makeLeg = (xOff) => {
      const pivot = new THREE.Group();
      pivot.position.set(xOff, 0.55, 0);
      const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.12, 0.32, 10), shortsMat);
      thigh.position.y = -0.14;
      const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.09, 0.26, 10), skinMat);
      shin.position.y = -0.38;
      const sock = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.1, 10), whiteMat);
      sock.position.y = -0.47;
      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.34), shoeMat);
      shoe.position.set(0, -0.52, 0.06);
      shoe.castShadow = true;
      pivot.add(thigh, shin, sock, shoe);
      return { pivot, thigh };
    };
    const leftLeg = makeLeg(-0.19);
    const rightLeg = makeLeg(0.19);
    bodyGroup.add(leftLeg.pivot, rightLeg.pivot);

    // Torso (shirt + sporty side trim + optional skirt)
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.62, 14), shirtMat);
    torso.position.y = 0.88;
    torso.castShadow = true;
    bodyGroup.add(torso);

    // Collar / trim accent
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.06, 8, 16), trimMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 1.18;
    bodyGroup.add(collar);

    // Side athletic stripes (大新運動服橘紅側條!)
    const stripeL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.54, 0.14), trimMat);
    stripeL.position.set(-0.34, 0.88, 0);
    const stripeR = stripeL.clone();
    stripeR.position.x = 0.34;
    bodyGroup.add(stripeL, stripeR);

    // Arms (pivoted at shoulder)
    const makeArm = (xOff) => {
      const pivot = new THREE.Group();
      pivot.position.set(xOff, 1.12, 0);
      const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.1, 0.24, 10), shirtMat);
      sleeve.position.y = -0.1;
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), skinMat);
      hand.position.y = -0.32;
      const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.08, 0.2, 10), skinMat);
      forearm.position.y = -0.22;
      pivot.add(sleeve, forearm, hand);
      return { pivot, sleeve };
    };
    const leftArm = makeArm(-0.42);
    const rightArm = makeArm(0.42);
    bodyGroup.add(leftArm.pivot, rightArm.pivot);

    // Cute Oversized Chibi Head
    const headGroup = new THREE.Group();
    headGroup.position.y = 1.62;
    bodyGroup.add(headGroup);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.46, 20, 18), skinMat);
    head.castShadow = true;
    headGroup.add(head);

    // Hair dome
    const hair = new THREE.Mesh(
      new THREE.SphereGeometry(0.485, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.56),
      hairMat
    );
    hair.rotation.x = -0.18;
    hair.position.y = 0.04;
    headGroup.add(hair);

    // Optional hair pigtails or bun
    if (opts.pigtails) {
      [-0.45, 0.45].forEach((px) => {
        const tail = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 12), hairMat);
        tail.position.set(px, -0.05, -0.14);
        headGroup.add(tail);
      });
    } else if (opts.hairBun) {
      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 12), hairMat);
      bun.position.set(0, 0.35, -0.32);
      headGroup.add(bun);
    }

    // Expressive glossy eyes + white catchlights + rosy cheeks!
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x1a1a2e });
    const cheekMat = new THREE.MeshBasicMaterial({ color: 0xff8787, transparent: true, opacity: 0.65 });
    [-0.17, 0.17].forEach((ex) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 10), eyeMat);
      eye.position.set(ex, -0.02, 0.41);
      headGroup.add(eye);

      const glint = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 8), whiteMat);
      glint.position.set(ex + 0.022, 0.015, 0.465);
      headGroup.add(glint);

      const cheek = new THREE.Mesh(new THREE.CircleGeometry(0.072, 12), cheekMat);
      cheek.position.set(ex * 1.45, -0.12, 0.42);
      cheek.rotation.y = ex > 0 ? 0.32 : -0.32;
      headGroup.add(cheek);
    });

    // Cute smile arc
    const smile = new THREE.Mesh(
      new THREE.TorusGeometry(0.075, 0.016, 6, 12, Math.PI),
      new THREE.MeshBasicMaterial({ color: 0xc92a2a })
    );
    smile.position.set(0, -0.14, 0.435);
    smile.rotation.z = Math.PI;
    headGroup.add(smile);

    // Optional cap (小學生棒球帽 / 捷運站長大盤帽)
    let capMat = null;
    if (opts.hasCap) {
      capMat = new THREE.MeshStandardMaterial({ color: opts.capColor || 0x1c7ed6, roughness: 0.5 });
      const capTop = new THREE.Mesh(
        new THREE.SphereGeometry(0.495, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.44),
        capMat
      );
      capTop.position.y = 0.08;
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.45, 0.06, 16, 1, false, -0.9, 1.8), capMat);
      brim.position.set(0, 0.16, 0.25);
      brim.rotation.x = 0.12;
      headGroup.add(capTop, brim);
    }

    // Optional cute school backpack (小學生必備黃色/藍色小書包！)
    if (opts.hasBackpack) {
      const packMat = new THREE.MeshStandardMaterial({ color: opts.packColor || 0xff922b, roughness: 0.65 });
      const pack = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.56, 0.24), packMat);
      pack.position.set(0, 0.92, -0.38);
      pack.castShadow = true;
      const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.22, 0.08), new THREE.MeshStandardMaterial({ color: 0xffe066 }));
      pocket.position.set(0, 0.8, -0.51);
      bodyGroup.add(pack, pocket);
    }

    // Optional props (glasses, headphones, tablet, book, headband)
    if (opts.glasses) {
      const gMat = new THREE.MeshStandardMaterial({ color: 0x343a40, metalness: 0.5 });
      [-0.17, 0.17].forEach((gx) => {
        const frame = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.018, 6, 16), gMat);
        frame.position.set(gx, -0.02, 0.45);
        headGroup.add(frame);
      });
    }
    if (opts.headphones) {
      const hpMat = new THREE.MeshStandardMaterial({ color: 0x339af0, roughness: 0.3 });
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.49, 0.04, 8, 20, Math.PI), hpMat);
      band.position.y = 0.05;
      headGroup.add(band);
      [-0.49, 0.49].forEach((hx) => {
        const ear = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.12, 12), hpMat);
        ear.rotation.z = Math.PI / 2;
        ear.position.set(hx, 0, 0);
        headGroup.add(ear);
      });
    }
    if (opts.prop === "tablet") {
      const tab = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.48, 0.04), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
      tab.position.set(0, -0.3, 0.22);
      tab.rotation.x = -0.6;
      const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.4), new THREE.MeshBasicMaterial({ color: 0x74c0fc }));
      scr.position.set(0, 0, 0.025);
      tab.add(scr);
      rightArm.pivot.add(tab);
      rightArm.pivot.rotation.x = -0.8;
    } else if (opts.prop === "book") {
      const book = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.32, 0.07), new THREE.MeshStandardMaterial({ color: 0xf08c00 }));
      book.position.set(0, -0.32, 0.22);
      book.rotation.x = -0.7;
      rightArm.pivot.add(book);
      rightArm.pivot.rotation.x = -0.75;
    } else if (opts.prop === "baton") {
      const baton = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.6, 8), new THREE.MeshBasicMaterial({ color: 0x51cf66 }));
      baton.position.set(0, -0.42, 0.22);
      baton.rotation.x = 0.6;
      rightArm.pivot.add(baton);
      rightArm.pivot.rotation.x = -0.9;
    }

    root.scale.setScalar(scale);

    return {
      root,
      bodyGroup,
      headGroup,
      leftLeg,
      rightLeg,
      leftArm,
      rightArm,
      materials: { shirtMat, trimMat, shortsMat, capMat },
      applyOutfit(outfit) {
        shirtMat.color.setHex(outfit.shirt);
        trimMat.color.setHex(outfit.trim);
        if (outfit.plaid) {
          shortsMat.map = getPlaidTex();
          shortsMat.color.setHex(0xffffff);
        } else {
          shortsMat.map = null;
          shortsMat.color.setHex(outfit.shorts);
        }
        shortsMat.needsUpdate = true;
        if (capMat) capMat.color.setHex(outfit.cap);
      }
    };
  }

  // 建立漂浮發光「e度」數位學伴小精靈（演奏廳 B5-1 主場彩蛋角色！）
  function createEduSprite() {
    const root = new THREE.Group();
    const floatGroup = new THREE.Group();
    floatGroup.position.y = 1.65;
    root.add(floatGroup);

    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x339af0,
      emissive: 0x1971c2,
      emissiveIntensity: 0.35,
      roughness: 0.25,
      metalness: 0.2
    });
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.72, 24, 20), bodyMat);
    body.castShadow = true;
    floatGroup.add(body);

    // Cute white visor face
    const visor = new THREE.Mesh(
      new THREE.SphereGeometry(0.55, 18, 14, -Math.PI * 0.35, Math.PI * 0.7, Math.PI * 0.32, Math.PI * 0.36),
      new THREE.MeshBasicMaterial({ color: 0x0f172a })
    );
    visor.rotation.y = Math.PI / 2;
    visor.position.z = 0.24;
    floatGroup.add(visor);

    // Glowing cyan smiling eyes
    const eyeGlow = new THREE.MeshBasicMaterial({ color: 0x66d9e8 });
    [-0.2, 0.2].forEach((ex) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 10), eyeGlow);
      eye.position.set(ex, 0.05, 0.72);
      floatGroup.add(eye);
    });

    // Cute antenna + glowing star tip
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.45, 8), new THREE.MeshStandardMaterial({ color: 0xd0bfff }));
    ant.position.y = 0.9;
    const tip = new THREE.Mesh(new THREE.OctahedronGeometry(0.16), new THREE.MeshBasicMaterial({ color: 0xffd43b }));
    tip.position.y = 1.18;
    floatGroup.add(ant, tip);

    // Orbiting AI halo ring
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(1.12, 0.055, 8, 32),
      new THREE.MeshBasicMaterial({ color: 0xb197fc })
    );
    halo.rotation.x = Math.PI / 2.4;
    floatGroup.add(halo);

    // Soft glowing ground ring
    const glowRing = new THREE.Mesh(
      new THREE.RingGeometry(0.65, 1.1, 24),
      new THREE.MeshBasicMaterial({ color: 0x74c0fc, side: THREE.DoubleSide, transparent: true, opacity: 0.6 })
    );
    glowRing.rotation.x = -Math.PI / 2;
    glowRing.position.y = 0.08;
    root.add(glowRing);

    return { root, floatGroup, halo, tip };
  }

  // 建立超萌 3D 校園生態客「黑冠麻鷺（大笨鳥）」
  function createHeron() {
    const root = new THREE.Group();
    const birdGroup = new THREE.Group();
    root.add(birdGroup);

    const brownMat = new THREE.MeshStandardMaterial({ color: 0x8b4c2d, roughness: 0.85 });
    const wingMat = new THREE.MeshStandardMaterial({ color: 0x6b3a22, roughness: 0.85 });
    const crownMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 });
    const yellowMat = new THREE.MeshStandardMaterial({ color: 0xfcc419, roughness: 0.5 });

    // Legs
    [-0.16, 0.16].forEach((lx) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.85, 6), yellowMat);
      leg.position.set(lx, 0.42, 0);
      birdGroup.add(leg);
    });

    // Plump oval body
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.48, 16, 14), brownMat);
    body.scale.set(0.88, 0.85, 1.25);
    body.position.set(0, 1.05, 0);
    body.castShadow = true;
    birdGroup.add(body);

    // Flappable wings
    const wingL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.52, 0.85), wingMat);
    wingL.position.set(-0.44, 1.08, 0);
    const wingR = wingL.clone();
    wingR.position.x = 0.44;
    birdGroup.add(wingL, wingR);

    // Neck + Head + Black Crown Crest + Beak
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 0.65, 10), brownMat);
    neck.position.set(0, 1.5, 0.34);
    neck.rotation.x = 0.25;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.26, 14, 12), brownMat);
    head.position.set(0, 1.82, 0.46);
    const crown = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.52, 8), crownMat);
    crown.position.set(0, 1.98, 0.22);
    crown.rotation.x = -1.1;
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.5, 8), yellowMat);
    beak.position.set(0, 1.78, 0.88);
    beak.rotation.x = Math.PI / 2 + 0.1;

    // Cute wide yellow eyes
    [-0.14, 0.14].forEach((ex) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffd43b }));
      eye.position.set(ex, 1.86, 0.64);
      const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.028, 6, 6), new THREE.MeshBasicMaterial({ color: 0x000000 }));
      pupil.position.set(ex * 1.05, 1.86, 0.69);
      birdGroup.add(eye, pupil);
    });
    birdGroup.add(neck, head, crown, beak);

    root.scale.setScalar(1.25);
    return { root, birdGroup, wingL, wingR, flapTimer: 0 };
  }

  function createPlayer(scene) {
    const player = createChibiHuman({
      scale: 1.32,
      shirtColor: 0xffe033,
      trimColor: 0xff5a1f,
      shortsColor: 0xffe033,
      hasCap: true,
      capColor: 0x1c7ed6,
      hasBackpack: true,
      packColor: 0xff922b
    });
    player.root.position.set(-51.5, 0, 2.2);
    player.root.rotation.y = Math.PI / 2;
    scene.add(player.root);
    return player;
  }

  function createNPCs(scene, npcConfigs) {
    const npcs = [];
    const markerGeo = new THREE.OctahedronGeometry(0.32);

    npcConfigs.forEach((cfg) => {
      let visual;
      if (cfg.visualType === "ai_sprite") {
        visual = createEduSprite();
      } else if (cfg.visualType === "heron") {
        visual = createHeron();
      } else if (cfg.visualType === "teacher") {
        visual = createChibiHuman({
          scale: 1.46,
          shirtColor: 0x20c997,
          trimColor: 0xffffff,
          shortsColor: 0x334e68,
          hairBun: true,
          glasses: true,
          prop: "tablet"
        });
      } else if (cfg.visualType === "senior") {
        visual = createChibiHuman({
          scale: 1.36,
          shirtColor: 0xfdfdfd,
          trimColor: 0x8d6748,
          plaid: true,
          headphones: true,
          prop: "tablet"
        });
      } else if (cfg.visualType === "handball") {
        visual = createChibiHuman({
          scale: 1.34,
          shirtColor: 0xc92a2a,
          trimColor: 0xffd43b,
          shortsColor: 0x212529,
          shoeColor: 0xe03131
        });
      } else if (cfg.visualType === "student_girl") {
        visual = createChibiHuman({
          scale: 1.3,
          shirtColor: 0xfdfdfd,
          trimColor: 0x8d6748,
          plaid: true,
          pigtails: true,
          prop: "book"
        });
      } else {
        // mrt_staff
        visual = createChibiHuman({
          scale: 1.48,
          shirtColor: 0x2b8a3e,
          trimColor: 0xffd43b,
          shortsColor: 0x1e293b,
          hasCap: true,
          capColor: 0x2b8a3e,
          prop: "baton"
        });
      }

      visual.root.position.set(cfg.pos.x, 0, cfg.pos.z);
      visual.root.rotation.y = cfg.facing || 0;

      // Floating glowing quest crystal above NPC head
      const markerMat = new THREE.MeshBasicMaterial({
        color: cfg.isB51Main ? 0xb197fc : 0xffd43b
      });
      const marker = new THREE.Mesh(markerGeo, markerMat);
      marker.position.y = cfg.visualType === "ai_sprite" ? 3.5 : 3.2;
      visual.root.add(marker);

      // Subtle glowing interaction circle on ground
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(1.1, 1.35, 24),
        new THREE.MeshBasicMaterial({
          color: cfg.isB51Main ? 0x7950f2 : 0xf59f00,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.55
        })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.08;
      visual.root.add(ring);

      scene.add(visual.root);

      npcs.push({
        config: cfg,
        visual,
        marker,
        ring,
        unlocked: false
      });
    });

    return npcs;
  }

  return { createPlayer, createNPCs };
})();
