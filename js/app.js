// 大新國小 3D 校園探險 × B5-1 生成式 AI 工作坊 主互動引擎
(function () {
  function bootApp() {
    const DATA = window.CAMPUS_DATA;
    const container = document.getElementById("canvas-container");
    const labelsLayer = document.getElementById("labels-layer");

    // ---------------------------------------------------------
    // 1. THREE.JS SCENE, RENDERER & LIGHTING
    // ---------------------------------------------------------
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87ceeb);
    scene.fog = new THREE.FogExp2(0x9bd7f2, 0.00165);

    const isCompactViewport = () => window.innerWidth <= 900;
    const isPhoneViewport = () => window.innerWidth <= 680;
    const getResponsiveFov = () => {
      const aspect = window.innerWidth / Math.max(1, window.innerHeight);
      return aspect < 0.85 ? 60 : aspect < 1.1 ? 54 : 48;
    };

    const camera = new THREE.PerspectiveCamera(getResponsiveFov(), window.innerWidth / window.innerHeight, 0.5, 950);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isPhoneViewport() ? 1.5 : 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    container.appendChild(renderer.domElement);

    const hemiLight = new THREE.HemisphereLight(0xeef8ff, 0x7cb36e, 0.85);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff7e6, 1.35);
    sunLight.position.set(85, 130, 75);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 20;
    sunLight.shadow.camera.far = 420;
    const d = 175;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);

    // ---------------------------------------------------------
    // 2. BUILD WORLD & CHARACTERS
    // ---------------------------------------------------------
    updateLoading(55, "正在建構大新國小校舍、藍海操場與世界村遊戲場...");
    const world = window.CampusWorld.build(scene);

    updateLoading(80, "正在召喚可愛大新小學生與 B5-1 研習互動角色...");
    const player = window.CampusCharacters.createPlayer(scene);
    const npcs = window.CampusCharacters.createNPCs(scene, DATA.npcs);

    // Ground click target ripple ring
    const clickRing = new THREE.Mesh(
      new THREE.RingGeometry(0.45, 0.85, 24),
      new THREE.MeshBasicMaterial({ color: 0xff922b, side: THREE.DoubleSide, transparent: true, opacity: 0 })
    );
    clickRing.rotation.x = -Math.PI / 2;
    clickRing.position.y = 0.14;
    scene.add(clickRing);

    // 3D Confetti celebration burst system
    const confettiParticles = [];
    const confettiGeo = new THREE.BoxGeometry(0.28, 0.28, 0.08);
    const confettiColors = [0xff6b6b, 0xffd43b, 0x51cf66, 0x339af0, 0xb197fc, 0xff922b];
    function spawnConfetti(origin, count = 42) {
      for (let i = 0; i < count; i++) {
        const mesh = new THREE.Mesh(
          confettiGeo,
          new THREE.MeshBasicMaterial({ color: confettiColors[i % confettiColors.length] })
        );
        mesh.position.set(origin.x, origin.y + 2.2, origin.z);
        const angle = Math.random() * Math.PI * 2;
        const spd = 2.5 + Math.random() * 5.5;
        scene.add(mesh);
        confettiParticles.push({
          mesh,
          vx: Math.cos(angle) * spd,
          vy: 5.5 + Math.random() * 6.5,
          vz: Math.sin(angle) * spd,
          rotSpeed: (Math.random() - 0.5) * 10,
          life: 2.2 + Math.random() * 0.9
        });
      }
    }

    // ---------------------------------------------------------
    // 3. STATE & CONTROLS
    // ---------------------------------------------------------
    const state = {
      keys: {},
      playerPos: new THREE.Vector3(-51.5, 0, 2.2),
      playerYaw: Math.PI / 2,
      playerVelY: 0,
      isGrounded: true,
      walkPhase: 0,
      targetPoint: null,
      pendingTalkNpc: null,
      stuckTimer: 0,
      camMode: "follow", // "follow" | "bird"
      camYaw: -1.32,
      camPitch: 0.34,
      camDist: 21,
      camTarget: new THREE.Vector3(-48, 2.2, 2.2),
      timeMode: "noon", // "morning" | "noon" | "sunset"
      showLabels: true,
      activeNpc: null,
      nearNpc: null,
      unlockedBadges: new Set(),
      autoTourActive: false,
      autoTourIndex: -1,
      currentZoneKey: null,
      dismissedZoneKey: null,
      lastEnteredCompRoomId: null,
      visitedCompRooms: new Set()
    };

    // Multi-touch & Mouse Camera Controller (1-finger drag to orbit, 2-finger pinch to zoom, tap to walk/talk!)
    const activePointers = new Map();
    let isDragging = false;
    let dragPointerId = null;
    let dragStartX = 0, dragStartY = 0;
    let dragMoved = 0;
    let lastPinchDist = null;
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

    renderer.domElement.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (activePointers.size === 1) {
        isDragging = true;
        dragPointerId = e.pointerId;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        dragMoved = 0;
        lastPinchDist = null;
      } else if (activePointers.size === 2) {
        isDragging = false;
        dragMoved = 999; // Cancel tap-to-walk when pinching
        const pts = Array.from(activePointers.values());
        lastPinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      }
    });

    window.addEventListener("pointermove", (e) => {
      if (!activePointers.has(e.pointerId)) return;
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (activePointers.size === 2) {
        const pts = Array.from(activePointers.values());
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        if (lastPinchDist !== null) {
          const delta = lastPinchDist - dist;
          const maxD = state.camMode === "bird" ? 390 : 120;
          const minD = state.camMode === "bird" ? 50 : 10;
          state.camDist = Math.max(minD, Math.min(maxD, state.camDist + delta * 0.22));
        }
        lastPinchDist = dist;
        return;
      }

      if (!isDragging || e.pointerId !== dragPointerId) return;
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragMoved += Math.hypot(dx, dy);

      state.camYaw -= dx * 0.0055;
      state.camPitch = Math.max(0.16, Math.min(1.25, state.camPitch + dy * 0.0045));
    });

    function handlePointerEnd(e) {
      if (!activePointers.has(e.pointerId)) return;
      activePointers.delete(e.pointerId);
      if (activePointers.size < 2) {
        lastPinchDist = null;
      }
      if (e.pointerId !== dragPointerId) return;
      const wasDrag = isDragging;
      isDragging = false;
      dragPointerId = null;

      // Treat tiny movement as click/tap-to-walk or tap-on-NPC
      const tapThreshold = e.pointerType === "touch" ? 12 : 7;
      if (wasDrag && dragMoved < tapThreshold && !isModalOrDialogueOpen()) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointerNdc, camera);

        // Check if clicked on an NPC
        const npcRoots = npcs.map((n) => n.visual.root);
        const hits = raycaster.intersectObjects(npcRoots, true);
        if (hits.length > 0) {
          const hitObj = hits[0].object;
          const found = npcs.find((n) => isDescendant(hitObj, n.visual.root));
          if (found) {
            walkToNpc(found);
            return;
          }
        }

        // Check if clicked on one of the 3 Computer Classroom Portals
        if (world.compPortals && world.compPortals.length > 0) {
          const portalGroups = world.compPortals.map((p) => p.group);
          const pHits = raycaster.intersectObjects(portalGroups, true);
          if (pHits.length > 0) {
            const pHit = pHits[0].object;
            const foundPortal = world.compPortals.find((p) => isDescendant(pHit, p.group));
            if (foundPortal) {
              goToComputerRoom(foundPortal.room.id, true);
              return;
            }
          }
        }

        // Otherwise walk to clicked ground point
        const pt = new THREE.Vector3();
        if (raycaster.ray.intersectPlane(groundPlane, pt)) {
          pt.x = Math.max(-270, Math.min(54, pt.x));
          pt.z = Math.max(-175, Math.min(160, pt.z));
          state.targetPoint = pt;
          state.pendingTalkNpc = null;
          state.stuckTimer = 0;
          clickRing.position.set(pt.x, 0.16, pt.z);
          clickRing.scale.setScalar(0.6);
          clickRing.material.opacity = 0.95;
        }
      }
    }

    window.addEventListener("pointerup", handlePointerEnd);
    window.addEventListener("pointercancel", handlePointerEnd);

    renderer.domElement.addEventListener("wheel", (e) => {
      e.preventDefault();
      const maxD = state.camMode === "bird" ? 390 : 120;
      const minD = state.camMode === "bird" ? 50 : 10;
      state.camDist = Math.max(minD, Math.min(maxD, state.camDist + e.deltaY * 0.055));
    }, { passive: false });

    function isDescendant(child, parent) {
      let cur = child;
      while (cur) {
        if (cur === parent) return true;
        cur = cur.parent;
      }
      return false;
    }

    // Keyboard Controls
    window.addEventListener("keydown", (e) => {
      const code = e.code;
      state.keys[code] = true;
      if (["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(code)) {
        state.targetPoint = null;
        state.pendingTalkNpc = null;
      }
      if (code === "Space" && state.isGrounded && !isModalOrDialogueOpen()) {
        e.preventDefault();
        state.playerVelY = 7.4;
        state.isGrounded = false;
      }
      if ((code === "KeyE" || code === "Enter") && !isModalOrDialogueOpen() && state.nearNpc) {
        openDialogue(state.nearNpc);
      }
      if (code === "Escape") {
        closeDialogue();
        closeModal();
      }
    });

    window.addEventListener("keyup", (e) => {
      state.keys[e.code] = false;
    });

    // Mobile D-pad bindings (multi-touch safe)
    const dpadMap = {
      "dpad-up": "ArrowUp",
      "dpad-down": "ArrowDown",
      "dpad-left": "ArrowLeft",
      "dpad-right": "ArrowRight"
    };
    Object.entries(dpadMap).forEach(([id, key]) => {
      const el = document.getElementById(id);
      if (!el) return;
      const down = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (el.setPointerCapture) { try { el.setPointerCapture(e.pointerId); } catch (_) {} }
        state.keys[key] = true;
        state.targetPoint = null;
      };
      const up = (e) => {
        if (e) e.stopPropagation();
        state.keys[key] = false;
      };
      el.addEventListener("pointerdown", down);
      el.addEventListener("pointerup", up);
      el.addEventListener("pointercancel", up);
      el.addEventListener("pointerleave", up);
    });
    const dpadJump = document.getElementById("dpad-jump");
    if (dpadJump) {
      dpadJump.addEventListener("click", () => {
        if (state.isGrounded) {
          state.playerVelY = 7.4;
          state.isGrounded = false;
        }
      });
    }

    // ---------------------------------------------------------
    // 4. FLOATING 3D LABELS
    // ---------------------------------------------------------
    const floatingLabels = [];
    function createWorldLabel(text, x, y, z, cls, onClick) {
      const el = document.createElement("div");
      el.className = "world-label " + cls;
      el.textContent = text;
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        if (onClick) onClick();
      });
      labelsLayer.appendChild(el);
      floatingLabels.push({ el, pos: new THREE.Vector3(x, y, z), cls });
      return el;
    }

    DATA.worldLabels.forEach((lb) => {
      createWorldLabel(lb.text, lb.x, lb.y, lb.z, lb.type, () => {
        // Walk near landmark
        const dest = new THREE.Vector3(lb.x, 0, lb.z);
        movePlayerToSpot(dest.x, dest.z, null);
      });
    });

    npcs.forEach((npc) => {
      const cls = npc.config.isB51Main ? "npc b51-main" : "npc";
      createWorldLabel(npc.config.labelText, npc.config.pos.x, 4.7, npc.config.pos.z, cls, () => {
        walkToNpc(npc);
      });
    });

    (DATA.computerRooms || []).forEach((rm) => {
      createWorldLabel(rm.labelText, rm.pos.x - 1.2, 5.4, rm.pos.z, "comp-room", () => {
        goToComputerRoom(rm.id, true);
      });
    });

    // ---------------------------------------------------------
    // 5. UI POPULATION (Outfits, Tour Stops, Handbook, Buttons)
    // ---------------------------------------------------------
    const outfitContainer = document.getElementById("outfit-row");
    DATA.outfits.forEach((o, idx) => {
      const btn = document.createElement("button");
      btn.className = "outfit-btn" + (idx === 0 ? " active" : "");
      btn.textContent = o.label;
      btn.title = o.desc;
      btn.addEventListener("click", () => {
        outfitContainer.querySelectorAll(".outfit-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        player.applyOutfit(o);
        showToast("👕 已換裝：" + o.desc);
        spawnConfetti(state.playerPos, 16);
      });
      outfitContainer.appendChild(btn);
    });

    const tourList = document.getElementById("tour-list");
    DATA.tourStops.forEach((stop, idx) => {
      const btn = document.createElement("button");
      btn.className = "tour-item" + (stop.b51 ? " b51-spot" : "");
      btn.dataset.stopId = stop.id;
      btn.innerHTML = `
        <span class="tour-icon">${stop.icon}</span>
        <div class="tour-meta">
          <div class="tour-name">${stop.name}</div>
          <div class="tour-sub">${stop.sub}</div>
        </div>
        <span class="tour-check" id="check-${stop.id}"></span>
      `;
      btn.addEventListener("click", () => {
        state.autoTourActive = false;
        updateAutoTourBtn();
        if (isCompactViewport()) {
          document.getElementById("side-panel").classList.add("collapsed");
        }
        goToTourStop(idx, true);
      });
      tourList.appendChild(btn);
    });

    function goToTourStop(idx, openNpcOnArrive = true) {
      const stop = DATA.tourStops[idx];
      if (!stop) return;
      state.autoTourIndex = idx;
      tourList.querySelectorAll(".tour-item").forEach((el, i) => el.classList.toggle("active", i === idx));

      if (stop.openCompRoom) {
        goToComputerRoom(stop.openCompRoom, true);
        return;
      }

      const npc = stop.npcId ? npcs.find((n) => n.config.id === stop.npcId) : null;
      movePlayerToSpot(stop.pos.x, stop.pos.z, openNpcOnArrive ? npc : null);

      // Frame camera nicely for this stop
      if (state.camMode === "bird") {
        setCamMode("follow");
      }
      if (stop.camOffset) {
        state.camYaw = Math.atan2(stop.camOffset.x, stop.camOffset.z);
        state.camDist = Math.min(44, Math.max(22, Math.hypot(stop.camOffset.x, stop.camOffset.z)));
      }
    }

    function goToComputerRoom(roomId, openModalAfter = false) {
      const rm = (DATA.computerRooms || []).find((r) => r.id === roomId) || (DATA.computerRooms || [])[1];
      if (!rm) return;
      closeDialogue();
      if (state.camMode === "bird") setCamMode("follow");
      const standOffsetX = openModalAfter ? -2.2 : -4.8;
      const safe = findFreePos(rm.pos.x + standOffsetX, rm.pos.z);
      state.playerPos.set(safe.x, 0, safe.z);
      state.playerYaw = Math.PI / 2;
      state.playerVelY = 4.0;
      state.isGrounded = false;
      state.targetPoint = null;
      state.pendingTalkNpc = null;
      state.camYaw = -1.35;
      state.camPitch = 0.36;
      state.camDist = 23;
      spawnConfetti(state.playerPos, 18);
      if (openModalAfter) {
        state.lastEnteredCompRoomId = rm.id;
        setTimeout(() => openCompModal(rm.id), 240);
      } else {
        showToast("🖥️ 已抵達 A 棟三間電腦教室（A201・A202・A301）！走進任一間即可開啟 Padlet！");
      }
    }

    function movePlayerToSpot(tx, tz, talkNpc) {
      const dist = Math.hypot(tx - state.playerPos.x, tz - state.playerPos.z);
      // If far or across buildings, smoothly hop right nearby so presenter never gets blocked!
      if (dist > 46 || isPathBlocked(state.playerPos.x, state.playerPos.z, tx, tz)) {
        const approachX = talkNpc ? tx + (talkNpc.config.pos.x > tx ? -2.6 : 2.6) : tx;
        const approachZ = talkNpc ? tz + 2.4 : tz;
        const safe = findFreePos(approachX, approachZ);
        state.playerPos.set(safe.x, 0, safe.z);
        state.playerVelY = 4.2;
        state.isGrounded = false;
        state.targetPoint = null;
        spawnConfetti(state.playerPos, 14);
        if (talkNpc) {
          faceTowards(talkNpc.config.pos.x, talkNpc.config.pos.z);
          setTimeout(() => openDialogue(talkNpc), 280);
        }
      } else {
        state.targetPoint = new THREE.Vector3(tx, 0, tz);
        state.pendingTalkNpc = talkNpc;
        state.stuckTimer = 0;
      }
    }

    function walkToNpc(npc) {
      const angle = Math.atan2(state.playerPos.z - npc.config.pos.z, state.playerPos.x - npc.config.pos.x);
      const tx = npc.config.pos.x + Math.cos(angle) * 3.1;
      const tz = npc.config.pos.z + Math.sin(angle) * 3.1;
      const dist = Math.hypot(state.playerPos.x - npc.config.pos.x, state.playerPos.z - npc.config.pos.z);
      if (dist < 6.5) {
        faceTowards(npc.config.pos.x, npc.config.pos.z);
        openDialogue(npc);
      } else {
        movePlayerToSpot(tx, tz, npc);
      }
    }

    function faceTowards(tx, tz) {
      state.playerYaw = Math.atan2(tx - state.playerPos.x, tz - state.playerPos.z);
    }

    // Auto-tour button
    const btnAutoTour = document.getElementById("btn-auto-tour");
    const btnNextStop = document.getElementById("btn-next-stop");
    function updateAutoTourBtn() {
      btnAutoTour.textContent = state.autoTourActive ? "⏸ 暫停導覽" : "🎬 開始導覽巡禮";
    }
    btnAutoTour.addEventListener("click", () => {
      state.autoTourActive = !state.autoTourActive;
      updateAutoTourBtn();
      if (state.autoTourActive) {
        const nextIdx = (state.autoTourIndex + 1) % DATA.tourStops.length;
        goToTourStop(nextIdx, true);
      }
    });
    btnNextStop.addEventListener("click", () => {
      const nextIdx = (state.autoTourIndex + 1) % DATA.tourStops.length;
      goToTourStop(nextIdx, true);
    });

    // Top HUD Controls
    const btnCamFollow = document.getElementById("btn-cam-follow");
    const btnCamBird = document.getElementById("btn-cam-bird");
    const btnTime = document.getElementById("btn-time");
    const btnLabels = document.getElementById("btn-labels");
    const btnTogglePanel = document.getElementById("btn-toggle-panel");
    const btnHandbook = document.getElementById("btn-handbook");

    function setCamMode(mode) {
      state.camMode = mode;
      btnCamFollow.classList.toggle("active", mode === "follow");
      btnCamBird.classList.toggle("active", mode === "bird");
      if (mode === "bird") {
        // Grand panoramic view covering Daxin Campus + MRT + Wenxin Forest Park + Amphitheatre + IKEA!
        state.camDist = 305;
        state.camPitch = 0.68;
        state.camYaw = 0.36;
      } else {
        state.camDist = 24;
        state.camPitch = 0.38;
      }
    }
    btnCamFollow.addEventListener("click", () => setCamMode("follow"));
    btnCamBird.addEventListener("click", () => setCamMode("bird"));

    const timeOrder = ["noon", "morning", "sunset"];
    const timeCfg = {
      noon: { label: "☀️ 陽光午后", sky: 0x87ceeb, fog: 0x9bd7f2, sunCol: 0xfff7e6, sunInt: 1.35, hemiInt: 0.85, sunPos: [85, 130, 75] },
      morning: { label: "🌅 清晨上學", sky: 0xa5d8ff, fog: 0xc5e4ff, sunCol: 0xffe8cc, sunInt: 1.15, hemiInt: 0.9, sunPos: [140, 85, -50] },
      sunset: { label: "🌇 夕陽放學", sky: 0xf4a261, fog: 0xf6bd85, sunCol: 0xff8c42, sunInt: 1.3, hemiInt: 0.65, sunPos: [-140, 52, 60] }
    };
    btnTime.addEventListener("click", () => {
      const next = timeOrder[(timeOrder.indexOf(state.timeMode) + 1) % timeOrder.length];
      state.timeMode = next;
      const cfg = timeCfg[next];
      btnTime.textContent = cfg.label;
      scene.background.setHex(cfg.sky);
      scene.fog.color.setHex(cfg.fog);
      sunLight.color.setHex(cfg.sunCol);
      sunLight.intensity = cfg.sunInt;
      sunLight.position.set(...cfg.sunPos);
      hemiLight.intensity = cfg.hemiInt;
    });

    btnLabels.addEventListener("click", () => {
      state.showLabels = !state.showLabels;
      btnLabels.classList.toggle("active", state.showLabels);
      labelsLayer.style.display = state.showLabels ? "block" : "none";
    });

    btnTogglePanel.addEventListener("click", () => {
      document.getElementById("side-panel").classList.toggle("collapsed");
    });

    // Default-collapse side tour drawer on phones & narrow tablets so 3D view stays spacious
    if (isCompactViewport()) {
      document.getElementById("side-panel").classList.add("collapsed");
    }

    // ---------------------------------------------------------
    // 6. INTERACTIVE DIALOGUE & BADGE SYSTEM
    // ---------------------------------------------------------
    const dialogueBox = document.getElementById("dialogue-box");
    const elNpcAvatar = document.getElementById("dlg-avatar");
    const elNpcName = document.getElementById("dlg-name");
    const elNpcRole = document.getElementById("dlg-role");
    const elNpcLoc = document.getElementById("dlg-loc");
    const elDlgBody = document.getElementById("dlg-body");
    const elDlgChoices = document.getElementById("dlg-choices");
    const interactPrompt = document.getElementById("interact-prompt");
    const interactBtn = document.getElementById("interact-btn");

    document.getElementById("dlg-close").addEventListener("click", closeDialogue);
    interactBtn.addEventListener("click", () => {
      if (state.nearNpc) openDialogue(state.nearNpc);
    });

    function isModalOrDialogueOpen() {
      return (
        dialogueBox.classList.contains("open") ||
        document.getElementById("handbook-modal").classList.contains("open") ||
        document.getElementById("comp-modal").classList.contains("open")
      );
    }

    function openDialogue(npc) {
      state.activeNpc = npc;
      state.targetPoint = null;
      state.pendingTalkNpc = null;

      // Turn NPC gently toward student
      const ang = Math.atan2(state.playerPos.x - npc.config.pos.x, state.playerPos.z - npc.config.pos.z);
      npc.visual.root.rotation.y = ang;

      elNpcAvatar.textContent = npc.config.avatar;
      elNpcAvatar.style.background = npc.config.avatarBg;
      elNpcName.textContent = npc.config.name;
      elNpcRole.textContent = npc.config.role;
      elNpcLoc.textContent = "📍 " + npc.config.location;

      renderDialogueNode(npc, "start", npc.config.greeting);
      dialogueBox.classList.add("open");
      interactPrompt.classList.remove("visible");
    }

    function renderDialogueNode(npc, nodeKey, overrideText) {
      const node = npc.config.nodes[nodeKey];
      if (!node) return;

      elDlgBody.innerHTML = overrideText || node.text;
      elDlgBody.scrollTop = 0;

      if (node.action === "handball_shoot") {
        world.triggerHandballShot();
        spawnConfetti(new THREE.Vector3(10.5, 1.5, 28), 36);
        showToast("🤾 咻——手球精準射門得分！！");
      } else if (node.action === "heron_flap") {
        npc.visual.flapTimer = 2.6;
        spawnConfetti(new THREE.Vector3(npc.config.pos.x, 1.5, npc.config.pos.z), 20);
      } else if (node.action === "celebrate_mini") {
        spawnConfetti(new THREE.Vector3(npc.config.pos.x, 2, npc.config.pos.z), 55);
      }

      elDlgChoices.innerHTML = "";
      (node.choices || []).forEach((ch) => {
        const b = document.createElement("button");
        b.className = "choice-btn" + (ch.isQuiz ? " quiz-btn" : "") + (ch.isSpecial ? " action-special" : "");
        b.textContent = ch.text;
        b.addEventListener("click", () => {
          if (ch.action === "goto_comp_rooms") {
            goToComputerRoom("comp_2", false);
            return;
          }
          if (ch.action === "handball_shoot") {
            world.triggerHandballShot();
            spawnConfetti(new THREE.Vector3(10.5, 1.5, 28), 36);
          } else if (ch.action === "heron_flap") {
            npc.visual.flapTimer = 2.6;
          }
          if (ch.unlockBadge) {
            unlockBadge(npc);
          }
          renderDialogueNode(npc, ch.next);
        });
        elDlgChoices.appendChild(b);
      });

      // Add helpful "Next Tour Stop" button at bottom when in tour or after dialogue
      if (state.autoTourActive) {
        const nextBtn = document.createElement("button");
        nextBtn.className = "choice-btn action-special";
        nextBtn.textContent = "➡️ 繼續前往下一站巡禮";
        nextBtn.addEventListener("click", () => {
          closeDialogue();
          const nextIdx = (state.autoTourIndex + 1) % DATA.tourStops.length;
          goToTourStop(nextIdx, true);
        });
        elDlgChoices.appendChild(nextBtn);
      }
    }

    function closeDialogue() {
      dialogueBox.classList.remove("open");
      state.activeNpc = null;
    }

    function unlockBadge(npc) {
      const bid = npc.config.badge.id;
      if (state.unlockedBadges.has(bid)) return;
      state.unlockedBadges.add(bid);
      npc.unlocked = true;
      npc.marker.material.color.setHex(0x20c997);
      npc.ring.material.color.setHex(0x20c997);
      spawnConfetti(state.playerPos, 48);

      // Update checkmarks in tour list
      const matchingStop = DATA.tourStops.find((s) => s.npcId === npc.config.id);
      if (matchingStop) {
        const chk = document.getElementById("check-" + matchingStop.id);
        if (chk) chk.textContent = "✅";
      }

      updateBadgeUI();
      if (state.unlockedBadges.size === npcs.length) {
        showToast("🏆 太強了！集滿全部 7 枚大新 × B5-1 探索徽章！！");
        setTimeout(() => {
          spawnConfetti(state.playerPos, 90);
          openModal();
        }, 1200);
      } else {
        showToast(`🎉 解鎖徽章：${npc.config.badge.icon} ${npc.config.badge.title} (${state.unlockedBadges.size}/${npcs.length})`);
      }
    }

    function updateBadgeUI() {
      document.getElementById("badge-count").textContent = `${state.unlockedBadges.size}/${npcs.length}`;
      const grid = document.getElementById("badge-grid");
      grid.innerHTML = "";
      npcs.forEach((npc) => {
        const b = npc.config.badge;
        const ok = state.unlockedBadges.has(b.id);
        const card = document.createElement("div");
        card.className = "badge-item" + (ok ? " unlocked" : "");
        card.style.cursor = "pointer";
        card.innerHTML = `
          <div class="b-icon">${ok ? b.icon : "🔒"}</div>
          <div class="b-title">${b.title}</div>
          <div class="b-desc">${ok ? b.desc : "前往「" + npc.config.location + "」與角色互動解鎖！"}</div>
        `;
        card.addEventListener("click", () => {
          closeModal();
          walkToNpc(npc);
        });
        grid.appendChild(card);
      });

      const certBanner = document.getElementById("cert-banner");
      if (state.unlockedBadges.size === npcs.length) {
        certBanner.style.display = "block";
      }
    }

    // Populate B5-1 Handbook cards
    const b51Container = document.getElementById("b51-cards");
    DATA.b51Handbook.forEach((c) => {
      const div = document.createElement("div");
      div.className = "b51-info-card";
      div.innerHTML = `<h4>${c.title}</h4><p>${c.body}</p>`;
      b51Container.appendChild(div);
    });
    updateBadgeUI();

    const modalEl = document.getElementById("handbook-modal");
    const compModalEl = document.getElementById("comp-modal");
    const compTabsEl = document.getElementById("comp-tabs");

    function renderCompModal(roomId) {
      const rooms = DATA.computerRooms || [];
      const rm = rooms.find((r) => r.id === roomId) || rooms[0];
      if (!rm) return;
      document.getElementById("comp-modal-title").textContent = `🖥️ 歡迎進入「${rm.name}（${rm.code}）」`;
      document.getElementById("comp-room-floor").textContent = `${rm.floor} ｜ ${rm.meetRole}`;
      compTabsEl.innerHTML = "";
      rooms.forEach((r) => {
        const tb = document.createElement("button");
        tb.className = "comp-tab" + (r.id === rm.id ? " active" : "");
        tb.textContent = `🖥️ ${r.name} ${r.code}`;
        tb.addEventListener("click", () => renderCompModal(r.id));
        compTabsEl.appendChild(tb);
      });
    }

    function openCompModal(roomId) {
      closeDialogue();
      renderCompModal(roomId);
      compModalEl.classList.add("open");
      if (!state.visitedCompRooms.has(roomId)) {
        state.visitedCompRooms.add(roomId);
        spawnConfetti(state.playerPos, 28);
        const chk = document.getElementById("check-stop_computers");
        if (chk) chk.textContent = "✅";
      }
    }

    function openModal() {
      updateBadgeUI();
      modalEl.classList.add("open");
    }
    function closeModal() {
      modalEl.classList.remove("open");
      compModalEl.classList.remove("open");
    }
    btnHandbook.addEventListener("click", openModal);
    document.getElementById("modal-close").addEventListener("click", closeModal);
    modalEl.addEventListener("click", (e) => { if (e.target === modalEl) closeModal(); });
    document.getElementById("comp-modal-close").addEventListener("click", closeModal);
    compModalEl.addEventListener("click", (e) => { if (e.target === compModalEl) closeModal(); });

    const copyBtn = document.getElementById("padlet-copy-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const url = DATA.schoolInfo.padletUrl;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(() => showToast("📋 已複製 B5-1 研習 Padlet 網址！"));
        } else {
          showToast("🔗 Padlet 網址：" + url);
        }
      });
    }

    // Auto-popup Verified Building & Office Directory Card
    const zgCard = document.getElementById("zone-guide-card");
    const zgTitle = document.getElementById("zg-title");
    const zgSub = document.getElementById("zg-sub");
    const zgAlert = document.getElementById("zg-alert");
    const zgFloors = document.getElementById("zg-floors");
    const zgActionBtn = document.getElementById("zg-action-btn");
    const zgToggleBtn = document.getElementById("zg-toggle");
    const zgHead = document.getElementById("zg-head");
    if (isPhoneViewport()) {
      zgCard.classList.add("minimized");
    }
    zgToggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      zgCard.classList.toggle("minimized");
    });
    zgHead.addEventListener("click", () => {
      if (isPhoneViewport()) {
        zgCard.classList.toggle("minimized");
      }
    });
    document.getElementById("zg-close").addEventListener("click", (e) => {
      e.stopPropagation();
      state.dismissedZoneKey = state.currentZoneKey;
      zgCard.classList.remove("visible");
    });

    function detectZoneKey(x, z) {
      if (x < -195 && z < -115) return "ikea";
      if (x < -94 && z > -100 && z < 170) return "park";
      if (x >= -94 && x < -60 && z > -98 && z < 105) return "mrt";
      if (x >= -55 && x <= -5 && z >= 44 && z <= 93) return "d_bldg";
      if (x >= 36 && x <= 54 && z >= -16 && z <= 75) return "playground";
      if (x >= -10 && x <= 37 && z >= -16 && z <= 92) return "track";
      if (x >= -6 && x <= 54 && z >= -93 && z <= -22) return "b_bldg";
      if (x >= -55 && x < -6 && z >= -93 && z <= -45) return "c_bldg";
      if (x >= -55 && x <= -40 && z >= -16 && z <= 11) return "gate";
      if (x >= -46 && x <= -12 && z >= -45 && z < 44) return "a_bldg";
      return null;
    }

    function updateZoneGuideCard(x, z) {
      const key = detectZoneKey(x, z);
      const guide = key && DATA.zoneGuides ? DATA.zoneGuides[key] : null;
      const shouldHide = !guide || isModalOrDialogueOpen() || state.camMode === "bird" || state.dismissedZoneKey === key;

      if (key !== state.currentZoneKey) {
        state.currentZoneKey = key;
        state.dismissedZoneKey = null;
        if (guide) {
          zgTitle.textContent = guide.title;
          zgSub.textContent = guide.subtitle || "";
          if (guide.alert) {
            zgAlert.innerHTML = guide.alert;
            zgAlert.style.display = "block";
          } else {
            zgAlert.style.display = "none";
          }
          zgFloors.innerHTML = "";
          (guide.floors || []).forEach((f) => {
            const row = document.createElement("div");
            row.className = "zg-row";
            row.innerHTML = `<span class="zg-floor-tag ${f.cls || ""}">${f.tag}</span><span>${f.text}</span>`;
            zgFloors.appendChild(row);
          });
          if (guide.actionText) {
            zgActionBtn.textContent = guide.actionText;
            zgActionBtn.style.display = "block";
            zgActionBtn.onclick = () => {
              if (guide.actionType === "goto_comp") {
                goToComputerRoom("comp_2", false);
              } else if (guide.actionType === "open_comp_1") {
                openCompModal("comp_1");
              }
            };
          } else {
            zgActionBtn.style.display = "none";
          }
        }
      }

      if (shouldHide) {
        zgCard.classList.remove("visible");
      } else {
        zgCard.classList.add("visible");
      }
    }

    let toastTimer = null;
    function showToast(msg) {
      const t = document.getElementById("toast");
      t.textContent = msg;
      t.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => t.classList.remove("show"), 3200);
    }

    // ---------------------------------------------------------
    // 7. COLLISION & ZONE DETECTION
    // ---------------------------------------------------------
    function collides(x, z, r = 0.85) {
      for (let i = 0; i < world.colliders.length; i++) {
        const c = world.colliders[i];
        if (x + r > c.minX && x - r < c.maxX && z + r > c.minZ && z - r < c.maxZ) {
          return true;
        }
      }
      return false;
    }

    function isPathBlocked(x1, z1, x2, z2) {
      const steps = 10;
      for (let i = 1; i < steps; i++) {
        const t = i / steps;
        if (collides(x1 + (x2 - x1) * t, z1 + (z2 - z1) * t, 0.7)) return true;
      }
      return false;
    }

    function findFreePos(x, z) {
      if (!collides(x, z, 0.9)) return { x, z };
      for (let rad = 2; rad <= 18; rad += 2) {
        for (let a = 0; a < 8; a++) {
          const ang = (a / 8) * Math.PI * 2;
          const nx = x + Math.cos(ang) * rad;
          const nz = z + Math.sin(ang) * rad;
          if (!collides(nx, nz, 0.9)) return { x: nx, z: nz };
        }
      }
      return { x: -50, z: 6 };
    }

    function getZoneName(x, z) {
      if (x < -195 && z < -115) return "🛋️ IKEA 臺中店（全臺最大旗艦店）";
      if (x < -130 && z < 25 && z > -65) return "🎪 文心森林公園・圓滿戶外劇場";
      if (x < -94) return "🌳 文心森林公園（8.88 公頃都會綠肺）";
      if (x < -60) return "🚇 文心路一段 ＆ 臺中捷運綠線";
      if (x < -8 && z > 44) return "🎭 D棟大新館・一樓演奏廳（B5-1 主場！）";
      if (x > 36 && z > -15 && z < 72) return "🦜 「世界村」共融遊戲場";
      if (x > -12 && z > -16) return "🏃 藍海操場 ＆ 世界冠軍手球場";
      if (x > -15 && z < -42 && z > -70) return "☀️ B棟中庭・太陽／月亮廣場";
      if (z < -68) return "🔬 北側教學區（C棟／B棟）";
      if (x < -40 && z > -24 && z < 26) return "🏫 文心路正門 ＆ 聰勤門前庭";
      return "🏛️ A棟文心樓・穿堂與行政區";
    }

    // ---------------------------------------------------------
    // 8. LIVE 2D INTERACTIVE MINIMAP
    // ---------------------------------------------------------
    const mmCanvas = document.getElementById("minimap-canvas");
    const mmCtx = mmCanvas.getContext("2d");
    const mmBounds = { minX: -275, maxX: 70, minZ: -190, maxZ: 170 };

    function worldToMM(x, z) {
      return {
        x: ((x - mmBounds.minX) / (mmBounds.maxX - mmBounds.minX)) * mmCanvas.width,
        y: ((z - mmBounds.minZ) / (mmBounds.maxZ - mmBounds.minZ)) * mmCanvas.height
      };
    }

    mmCanvas.addEventListener("click", (e) => {
      const rect = mmCanvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      const wx = mmBounds.minX + (px / mmCanvas.width) * (mmBounds.maxX - mmBounds.minX);
      const wz = mmBounds.minZ + (py / mmCanvas.height) * (mmBounds.maxZ - mmBounds.minZ);
      movePlayerToSpot(wx, wz, null);
    });

    function drawMinimap() {
      const ctx = mmCtx;
      const w = mmCanvas.width, h = mmCanvas.height;
      ctx.clearRect(0, 0, w, h);

      ctx.fillStyle = "#e8f3e8";
      ctx.fillRect(0, 0, w, h);

      const drawRect = (x1, z1, x2, z2, fill, stroke) => {
        const p1 = worldToMM(x1, z1);
        const p2 = worldToMM(x2, z2);
        ctx.fillStyle = fill;
        ctx.fillRect(p1.x, p1.y, p2.x - p1.x, p2.y - p1.y);
        if (stroke) {
          ctx.strokeStyle = stroke;
          ctx.lineWidth = 1;
          ctx.strokeRect(p1.x, p1.y, p2.x - p1.x, p2.y - p1.y);
        }
      };

      // 文心森林公園
      drawRect(-285, -94, -96, 168, "#a9dfaa", "#2b8a3e");
      // 圓滿戶外劇場
      const ampP = worldToMM(-172, -16);
      ctx.beginPath(); ctx.arc(ampP.x, ampP.y, 14, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff"; ctx.fill(); ctx.strokeStyle = "#1971c2"; ctx.stroke();

      // IKEA
      drawRect(-269, -186, -201, -130, "#0058a3", "#ffdb00");

      // Roads & MRT Green Line
      drawRect(-92, -190, -62, 170, "#adb5bd");
      drawRect(-275, -115, 70, -95, "#adb5bd");
      drawRect(-79, -190, -75, 170, "#2b8a3e");

      // Daxin Campus
      drawRect(-54.5, -92.5, 53.8, 92.5, "#fff8e1", "#e8590c");
      // 藍海操場
      drawRect(-6, -14, 38, 78, "#4dabf7", "#1864ab");
      // Buildings A/B/C & D
      drawRect(-39, -43, -20, 43, "#e6a36e");
      drawRect(-49, -85, 41, -69, "#e6a36e");
      drawRect(28, -69, 41, -30, "#e6a36e");
      drawRect(-53, 49, -13, 84, "#9775fa", "#5f3dc4");

      // Computer classroom portal dots on minimap (emerald green)
      (DATA.computerRooms || []).forEach((rm) => {
        const p = worldToMM(rm.pos.x - 1, rm.pos.z);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3.0, 0, Math.PI * 2);
        ctx.fillStyle = "#0ca678";
        ctx.fill();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // NPC Dots
      npcs.forEach((npc) => {
        const p = worldToMM(npc.config.pos.x, npc.config.pos.z);
        ctx.beginPath();
        ctx.arc(p.x, p.y, npc.config.isB51Main ? 4.2 : 3.2, 0, Math.PI * 2);
        ctx.fillStyle = npc.unlocked ? "#20c997" : (npc.config.isB51Main ? "#7950f2" : "#f59f00");
        ctx.fill();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Player dot + facing triangle
      const pp = worldToMM(state.playerPos.x, state.playerPos.z);
      ctx.save();
      ctx.translate(pp.x, pp.y);
      ctx.rotate(-state.playerYaw + Math.PI);
      ctx.beginPath();
      ctx.moveTo(0, -6); ctx.lineTo(4.5, 5); ctx.lineTo(-4.5, 5);
      ctx.closePath();
      ctx.fillStyle = "#e03131";
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();
    }

    // ---------------------------------------------------------
    // 9. ANIMATION LOOP
    // ---------------------------------------------------------
    const clock = new THREE.Clock();
    const zoneLabelEl = document.getElementById("zone-badge");
    const tmpVec = new THREE.Vector3();

    function animate() {
      requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      // 1. World animations (MRT, clouds, flag, handball shot)
      world.update(dt, elapsed);

      // 2. Player Movement
      let moveX = 0, moveZ = 0;
      const canControl = !isModalOrDialogueOpen();

      if (canControl) {
        const forward = (state.keys["KeyW"] || state.keys["ArrowUp"] ? 1 : 0) - (state.keys["KeyS"] || state.keys["ArrowDown"] ? 1 : 0);
        const right = (state.keys["KeyD"] || state.keys["ArrowRight"] ? 1 : 0) - (state.keys["KeyA"] || state.keys["ArrowLeft"] ? 1 : 0);

        if (forward !== 0 || right !== 0) {
          const sinY = Math.sin(state.camYaw);
          const cosY = Math.cos(state.camYaw);
          // Forward vector points from camera toward target (-sinY, -cosY)
          moveX = -sinY * forward + cosY * right;
          moveZ = -cosY * forward - sinY * right;
        } else if (state.targetPoint) {
          const dx = state.targetPoint.x - state.playerPos.x;
          const dz = state.targetPoint.z - state.playerPos.z;
          const dist = Math.hypot(dx, dz);
          if (dist < 1.3) {
            state.targetPoint = null;
            if (state.pendingTalkNpc) {
              const tNpc = state.pendingTalkNpc;
              state.pendingTalkNpc = null;
              faceTowards(tNpc.config.pos.x, tNpc.config.pos.z);
              openDialogue(tNpc);
            }
          } else {
            moveX = dx / dist;
            moveZ = dz / dist;
          }
        }
      }

      const moveLen = Math.hypot(moveX, moveZ);
      const isMoving = moveLen > 0.01;
      const speed = (state.keys["ShiftLeft"] || state.keys["ShiftRight"] ? 21 : 13.5);

      if (isMoving) {
        const nx = moveX / moveLen;
        const nz = moveZ / moveLen;
        const stepX = nx * speed * dt;
        const stepZ = nz * speed * dt;

        let moved = false;
        if (!collides(state.playerPos.x + stepX, state.playerPos.z)) {
          state.playerPos.x += stepX;
          moved = true;
        }
        if (!collides(state.playerPos.x, state.playerPos.z + stepZ)) {
          state.playerPos.z += stepZ;
          moved = true;
        }

        // If auto-walking and stuck against a corner, gently stop
        if (!moved && state.targetPoint) {
          state.stuckTimer += dt;
          if (state.stuckTimer > 0.9) {
            state.targetPoint = null;
          }
        }

        // Clamp within world limits
        state.playerPos.x = Math.max(-272, Math.min(54, state.playerPos.x));
        state.playerPos.z = Math.max(-175, Math.min(160, state.playerPos.z));

        // Smooth rotate facing direction
        const targetYaw = Math.atan2(nx, nz);
        let diff = targetYaw - state.playerYaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        state.playerYaw += diff * Math.min(1, dt * 11);

        // Cheerful Chibi walk cycle
        state.walkPhase += dt * (speed > 16 ? 15 : 10.5);
        const swing = Math.sin(state.walkPhase) * 0.65;
        player.leftLeg.pivot.rotation.x = swing;
        player.rightLeg.pivot.rotation.x = -swing;
        player.leftArm.pivot.rotation.x = -swing * 0.85;
        player.rightArm.pivot.rotation.x = swing * 0.85;
        player.bodyGroup.position.y = Math.abs(Math.sin(state.walkPhase)) * 0.14;
      } else {
        // Gentle idle breathing
        player.leftLeg.pivot.rotation.x *= 0.82;
        player.rightLeg.pivot.rotation.x *= 0.82;
        player.leftArm.pivot.rotation.x *= 0.82;
        player.rightArm.pivot.rotation.x *= 0.82;
        player.bodyGroup.position.y = Math.sin(elapsed * 2.8) * 0.03;
      }

      // Gravity & Jumping
      if (!state.isGrounded || state.playerPos.y > 0) {
        state.playerVelY -= 20 * dt;
        state.playerPos.y += state.playerVelY * dt;
        if (state.playerPos.y <= 0) {
          state.playerPos.y = 0;
          state.playerVelY = 0;
          state.isGrounded = true;
        }
      }

      player.root.position.copy(state.playerPos);
      player.root.rotation.y = state.playerYaw;

      // Update click ring pulse
      if (clickRing.material.opacity > 0.01) {
        clickRing.material.opacity = Math.max(0, clickRing.material.opacity - dt * 1.1);
        clickRing.scale.addScalar(dt * 1.4);
      }

      // 3. NPC Idle Animations & Proximity Detection
      let closestNpc = null;
      let closestDist = 9.5;
      npcs.forEach((npc, i) => {
        npc.marker.rotation.y = elapsed * 2.2 + i;
        npc.marker.position.y = (npc.config.visualType === "ai_sprite" ? 3.5 : 3.2) + Math.sin(elapsed * 3.2 + i) * 0.22;

        if (npc.config.visualType === "ai_sprite") {
          npc.visual.floatGroup.position.y = 1.68 + Math.sin(elapsed * 2.6) * 0.24;
          npc.visual.halo.rotation.z = elapsed * 1.6;
          npc.visual.tip.rotation.y = elapsed * 3.0;
        } else if (npc.config.visualType === "heron") {
          if (npc.visual.flapTimer > 0) {
            npc.visual.flapTimer -= dt;
            const fl = Math.sin(elapsed * 22) * 0.9;
            npc.visual.wingL.rotation.z = fl + 0.5;
            npc.visual.wingR.rotation.z = -fl - 0.5;
            npc.visual.birdGroup.position.y = Math.abs(Math.sin(elapsed * 11)) * 0.55;
            npc.visual.root.rotation.y += dt * 4.5;
          } else {
            npc.visual.wingL.rotation.z *= 0.85;
            npc.visual.wingR.rotation.z *= 0.85;
            npc.visual.birdGroup.position.y = Math.sin(elapsed * 2.2) * 0.04;
          }
        } else if (npc.visual.bodyGroup) {
          npc.visual.bodyGroup.position.y = Math.sin(elapsed * 2.4 + i) * 0.04;
        }

        const dist = Math.hypot(state.playerPos.x - npc.config.pos.x, state.playerPos.z - npc.config.pos.z);
        if (dist < closestDist) {
          closestDist = dist;
          closestNpc = npc;
        }
      });

      state.nearNpc = closestNpc;
      if (closestNpc && !isModalOrDialogueOpen()) {
        interactBtn.textContent = `💬 按 [E] 與「${closestNpc.config.name}」互動對話`;
        interactPrompt.classList.add("visible");
      } else {
        interactPrompt.classList.remove("visible");
      }

      // 3b. Check walk-in entry into ANY of the 3 Computer Classrooms (A201 / A202 / A301)
      let insideCompId = null;
      (DATA.computerRooms || []).forEach((rm) => {
        const dComp = Math.hypot(state.playerPos.x - (rm.pos.x - 1.3), state.playerPos.z - rm.pos.z);
        if (dComp < 2.9) {
          insideCompId = rm.id;
        }
      });
      if (insideCompId && insideCompId !== state.lastEnteredCompRoomId && !isModalOrDialogueOpen()) {
        state.lastEnteredCompRoomId = insideCompId;
        state.targetPoint = null;
        openCompModal(insideCompId);
      } else if (!insideCompId) {
        state.lastEnteredCompRoomId = null;
      }

      // 4. Confetti particle update
      for (let i = confettiParticles.length - 1; i >= 0; i--) {
        const p = confettiParticles[i];
        p.life -= dt;
        p.vy -= 12 * dt;
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y += p.vy * dt;
        p.mesh.position.z += p.vz * dt;
        p.mesh.rotation.x += p.rotSpeed * dt;
        p.mesh.rotation.y += p.rotSpeed * dt;
        if (p.life <= 0 || p.mesh.position.y < 0.1) {
          scene.remove(p.mesh);
          confettiParticles.splice(i, 1);
        }
      }

      // 5. Smooth Camera Update
      const desiredTarget = state.camMode === "bird"
        ? new THREE.Vector3(-88, 2, -16)
        : new THREE.Vector3(state.playerPos.x, state.playerPos.y + 2.3, state.playerPos.z);

      state.camTarget.lerp(desiredTarget, Math.min(1, dt * 6.5));

      const horizDist = Math.cos(state.camPitch) * state.camDist;
      const vertDist = Math.sin(state.camPitch) * state.camDist;
      const desiredCamPos = new THREE.Vector3(
        state.camTarget.x + Math.sin(state.camYaw) * horizDist,
        state.camTarget.y + vertDist,
        state.camTarget.z + Math.cos(state.camYaw) * horizDist
      );
      camera.position.lerp(desiredCamPos, Math.min(1, dt * 8));
      camera.lookAt(state.camTarget);

      // 6. Update Zone Badge, Auto-Popup Building Guide Card & 3D Floating Labels (with smart screen-space anti-overlap!)
      zoneLabelEl.textContent = getZoneName(state.playerPos.x, state.playerPos.z);
      updateZoneGuideCard(state.playerPos.x, state.playerPos.z);

      if (state.showLabels) {
        const w = window.innerWidth, h = window.innerHeight;
        const padX = isPhoneViewport() ? 32 : 60;
        const padTop = isPhoneViewport() ? 115 : 84;
        const padBot = isPhoneViewport() ? 145 : 75;
        // Prioritize NPC labels & computer rooms in follow mode, and landmarks/buildings in bird mode
        const candidates = [];
        floatingLabels.forEach((lb) => {
          tmpVec.copy(lb.pos);
          tmpVec.project(camera);
          const dist = camera.position.distanceTo(lb.pos);
          const isNpc = lb.cls.includes("npc");
          const isComp = lb.cls.includes("comp-room");
          const isLandmark = lb.cls.includes("landmark");
          const maxDist = state.camMode === "bird" ? 560 : (isNpc || isComp ? 95 : isLandmark ? 380 : 165);
          const sx = (tmpVec.x * 0.5 + 0.5) * w;
          const sy = (-tmpVec.y * 0.5 + 0.5) * h;
          const inSafeBounds = tmpVec.z < 1 && dist < maxDist && sx > padX && sx < w - padX && sy > padTop && sy < h - padBot;
          if (!inSafeBounds || (state.camMode === "bird" && (isNpc || isComp) && !lb.cls.includes("b51-main"))) {
            lb.el.style.opacity = "0";
            lb.el.style.pointerEvents = "none";
          } else {
            const prio = lb.cls.includes("b51-main") || isComp ? 0 : (isNpc ? 1 : (isLandmark ? 2 : 3));
            candidates.push({ lb, sx, sy, dist, prio });
          }
        });

        candidates.sort((a, b) => a.prio - b.prio || a.dist - b.dist);
        const maxLabels = isPhoneViewport() ? 5 : 14;
        const placed = [];
        candidates.forEach(({ lb, sx, sy, dist }) => {
          if (placed.length >= maxLabels) {
            lb.el.style.opacity = "0";
            lb.el.style.pointerEvents = "none";
            return;
          }
          let y = sy;
          const bw = isPhoneViewport() ? 145 : 175;
          const bh = isPhoneViewport() ? 26 : 30;
          let hidden = false;
          for (let tries = 0; tries < 2; tries++) {
            const hit = placed.some((p) => Math.abs(p.x - sx) < bw * 0.85 && Math.abs(p.y - y) < bh);
            if (!hit) break;
            if (tries === 0) {
              y -= bh;
            } else {
              hidden = true;
            }
          }
          if (hidden || y < padTop) {
            lb.el.style.opacity = "0";
            lb.el.style.pointerEvents = "none";
          } else {
            placed.push({ x: sx, y });
            lb.el.style.left = sx + "px";
            lb.el.style.top = y + "px";
            lb.el.style.opacity = dist > 260 ? "0.82" : "1";
            lb.el.style.pointerEvents = "auto";
          }
        });
      }

      drawMinimap();
      renderer.render(scene, camera);
    }

    window.addEventListener("resize", () => {
      camera.fov = getResponsiveFov();
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isPhoneViewport() ? 1.5 : 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // Ready! Enable start button
    updateLoading(100, "大新國小 3D 校園與 B5-1 研習彩蛋全部就緒！");
    const startBtn = document.getElementById("start-btn");
    startBtn.disabled = false;
    startBtn.textContent = "🎒 揹上書包，走進大新國小！";
    startBtn.addEventListener("click", () => {
      document.getElementById("loading-screen").classList.add("hidden");
      showToast("✨ 歡迎來到大新國小！先跟門口的林老師或去演奏廳找 e度小精靈聊聊吧！");
    });

    animate();
  }

  function updateLoading(pct, msg) {
    const bar = document.getElementById("loading-bar");
    const tip = document.getElementById("loading-tips");
    if (bar) bar.style.width = pct + "%";
    if (tip) tip.textContent = msg;
  }

  if (window.THREE) {
    bootApp();
  } else {
    window.addEventListener("three-ready", bootApp, { once: true });
  }
})();
