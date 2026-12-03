(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  document.documentElement.classList.add("js");

  // 1. Force-Reactive Vector Particle Field + Click Shockwave Canvas (60fps)
  const canvas = document.getElementById("kineticCanvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  const shockwaves = [];
  let pointerX = -999;
  let pointerY = -999;
  let smoothPX = -999;
  let smoothPY = -999;
  let canvasW = 0;
  let canvasH = 0;
  let particles = [];
  let canvasRaf = 0;

  function spawnShockwave(x, y, color = "#FF3D1F") {
    if (prefersReducedMotion) return;
    shockwaves.push({ x, y, r: 8, maxR: 260, alpha: 0.9, color });
  }

  function initCanvas() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvasW = window.innerWidth;
    canvasH = window.innerHeight;
    canvas.width = Math.floor(canvasW * dpr);
    canvas.height = Math.floor(canvasH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const spacing = canvasW < 768 ? 78 : 64;
    particles = [];
    for (let y = spacing * 0.5; y < canvasH; y += spacing) {
      for (let x = spacing * 0.5; x < canvasW; x += spacing) {
        particles.push({
          ox: x,
          oy: y,
          x,
          y,
          vx: 0,
          vy: 0,
          phase: (x * 0.015 + y * 0.015) % (Math.PI * 2)
        });
      }
    }
  }

  function drawCanvas(now) {
    if (!ctx) return;
    ctx.clearRect(0, 0, canvasW, canvasH);
    const t = now * 0.0012;

    if (smoothPX < -500 && pointerX > -500) {
      smoothPX = pointerX;
      smoothPY = pointerY;
    } else if (pointerX > -500) {
      smoothPX += (pointerX - smoothPX) * 0.14;
      smoothPY += (pointerY - smoothPY) * 0.14;
    }

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const waveX = Math.cos(t + p.phase) * 4;
      const waveY = Math.sin(t * 1.15 + p.phase) * 4;
      let tx = p.ox + waveX;
      let ty = p.oy + waveY;

      const dx = p.ox - smoothPX;
      const dy = p.oy - smoothPY;
      const dist = Math.hypot(dx, dy);
      let heat = 0;

      if (dist < 170 && smoothPX > -500) {
        const force = (1 - dist / 170) * 34;
        const angle = Math.atan2(dy, dx);
        tx += Math.cos(angle) * force;
        ty += Math.sin(angle) * force;
        heat = 1 - dist / 170;
      }

      for (let s = 0; s < shockwaves.length; s++) {
        const sw = shockwaves[s];
        const sdx = p.ox - sw.x;
        const sdy = p.oy - sw.y;
        const sdist = Math.hypot(sdx, sdy);
        const band = Math.abs(sdist - sw.r);
        if (band < 42) {
          const push = (1 - band / 42) * 28 * sw.alpha;
          const ang = Math.atan2(sdy, sdx);
          tx += Math.cos(ang) * push;
          ty += Math.sin(ang) * push;
          heat = Math.max(heat, (1 - band / 42) * sw.alpha);
        }
      }

      p.vx = (p.vx + (tx - p.x) * 0.16) * 0.76;
      p.vy = (p.vy + (ty - p.y) * 0.16) * 0.76;
      p.x += p.vx;
      p.y += p.vy;

      const angle = Math.atan2(p.vy + waveY * 0.1, p.vx + 10);
      const len = 5 + heat * 11;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(angle);
      ctx.strokeStyle = heat > 0.45
        ? `rgba(216, 255, 61, ${(0.24 + heat * 0.65).toFixed(2)})`
        : heat > 0.12
          ? `rgba(255, 61, 31, ${(0.18 + heat * 0.55).toFixed(2)})`
          : "rgba(244, 241, 234, 0.11)";
      ctx.lineWidth = heat > 0.35 ? 1.8 : 1;
      ctx.beginPath();
      ctx.moveTo(-len * 0.5, 0);
      ctx.lineTo(len * 0.5, 0);
      ctx.stroke();
      ctx.restore();
    }

    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const sw = shockwaves[i];
      sw.r += 11;
      sw.alpha *= 0.92;
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
      ctx.strokeStyle = sw.color === "#D8FF3D"
        ? `rgba(216, 255, 61, ${sw.alpha.toFixed(2)})`
        : `rgba(255, 61, 31, ${sw.alpha.toFixed(2)})`;
      ctx.lineWidth = 2;
      ctx.stroke();
      if (sw.alpha < 0.03 || sw.r > sw.maxR) shockwaves.splice(i, 1);
    }

    if (!prefersReducedMotion && !document.hidden) {
      canvasRaf = requestAnimationFrame(drawCanvas);
    }
  }

  if (canvas && ctx) {
    initCanvas();
    if (prefersReducedMotion) {
      drawCanvas(0);
    } else {
      canvasRaf = requestAnimationFrame(drawCanvas);
    }
    window.addEventListener("resize", () => {
      initCanvas();
      if (prefersReducedMotion) drawCanvas(0);
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        cancelAnimationFrame(canvasRaf);
      } else if (!prefersReducedMotion) {
        canvasRaf = requestAnimationFrame(drawCanvas);
      }
    });
  }

  // 2. Live HUD Coordinates, Scroll Rail & Scroll-Skewed Ribbons
  const hudCoords = document.getElementById("hudCoords");
  const scrollRailFill = document.getElementById("scrollRailFill");
  const siteHeader = document.getElementById("siteHeader");
  const tickerHot = document.getElementById("tickerHot");
  const tickerDark = document.getElementById("tickerDark");
  let lastScrollY = window.scrollY;
  let scrollVel = 0;
  let scrollTicking = false;

  if (finePointer) {
    window.addEventListener("pointermove", (e) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (hudCoords) {
        const sx = String(Math.round(e.clientX)).padStart(4, "0");
        const sy = String(Math.round(e.clientY)).padStart(4, "0");
        hudCoords.textContent = `X:${sx} Y:${sy}`;
      }
    }, { passive: true });
  }

  window.addEventListener("pointerdown", (e) => {
    spawnShockwave(e.clientX, e.clientY, "#FF3D1F");
  }, { passive: true });

  function updateScrollEffects() {
    scrollTicking = false;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    if (scrollRailFill) scrollRailFill.style.transform = `scaleX(${progress.toFixed(4)})`;
    if (siteHeader) siteHeader.classList.toggle("is-scrolled", window.scrollY > 40);

    const delta = window.scrollY - lastScrollY;
    lastScrollY = window.scrollY;
    scrollVel = Math.max(-10, Math.min(10, delta * 0.22));
    if (!prefersReducedMotion) {
      if (tickerHot) tickerHot.style.transform = `skewX(${(-scrollVel * 0.65).toFixed(2)}deg)`;
      if (tickerDark) tickerDark.style.transform = `skewX(${(scrollVel * 0.65).toFixed(2)}deg)`;
    }
  }

  window.addEventListener("scroll", () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateScrollEffects);
    }
  }, { passive: true });
  updateScrollEffects();

  // 3. Mobile Drawer Navigation
  const navToggle = document.getElementById("navToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  function closeDrawer() {
    if (!navToggle || !mobileDrawer) return;
    navToggle.setAttribute("aria-expanded", "false");
    mobileDrawer.hidden = true;
  }
  if (navToggle && mobileDrawer) {
    navToggle.addEventListener("click", () => {
      const open = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!open));
      mobileDrawer.hidden = open;
    });
    mobileDrawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeDrawer));
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDrawer();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 820) closeDrawer();
    });
  }

  // 4. Kinetic Character Scramble Decoder
  const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#*+";
  function scrambleElement(el) {
    if (!el || prefersReducedMotion) return;
    const target = el.dataset.scramble || el.textContent;
    let frame = 0;
    const total = Math.max(18, target.length * 2);
    clearInterval(el._scrambleTimer);
    el._scrambleTimer = setInterval(() => {
      frame += 1;
      const locked = Math.floor((frame / total) * target.length);
      let out = "";
      for (let i = 0; i < target.length; i++) {
        if (target[i] === " " || i < locked) {
          out += target[i];
        } else {
          out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }
      el.textContent = out;
      if (frame >= total) {
        el.textContent = target;
        clearInterval(el._scrambleTimer);
      }
    }, 28);
  }

  document.querySelectorAll("[data-scramble]").forEach((el, idx) => {
    if (!prefersReducedMotion) {
      setTimeout(() => scrambleElement(el), 180 + idx * 140);
      el.addEventListener("mouseenter", () => scrambleElement(el));
    }
  });

  // 5. Magnetic Pull on Primary Controls
  if (finePointer && !prefersReducedMotion) {
    document.querySelectorAll(".magnet-target").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
        el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      el.addEventListener("pointerleave", () => {
        el.style.transform = "translate3d(0, 0, 0)";
      });
    });
  }

  // 6. Hero Metric Count-Up Odometer
  function runCountUp(el) {
    const goal = Number(el.dataset.count);
    if (!Number.isFinite(goal) || prefersReducedMotion) return;
    const dur = 1100;
    const start = performance.now();
    function step(now) {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 4);
      el.textContent = String(Math.round(goal * eased));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  document.querySelectorAll("[data-count]").forEach(runCountUp);

  // 7. Orbital Director Yuki 3D Stage & Live Act Switcher
  const ACTS = [
    {
      take: "ACT 01 // VIDEO STUDIO",
      stack: "claude-video-effects + motlab + remotion",
      quote: "Mandatory interactive Style Picker fires before every video render, auto-connecting 56 face-tracked behind-head FX + WebCodecs canvas scenes."
    },
    {
      take: "ACT 02 // VISION & DESKTOP OS",
      stack: "playwright + desktop-commander + OmniParser",
      quote: "Runs Observe -> Parse -> Act -> Verify across browser DOM, Windows desktop processes, and CPU/ONNX coordinate parsing with 14 local repos."
    },
    {
      take: "ACT 03 // ANTI-SLOP UI FORGE",
      stack: "unslop-anything + impeccable + motionsites",
      quote: "Audits 33 UI anti-slop patterns locally, enforces strict CSP & XSS-safe DOM rendering, and ships real 60fps kinetic choreography."
    },
    {
      take: "ACT 04 // INCREMENTAL SYNC",
      stack: "sync-update.py + doctor.py + AGENTS.md",
      quote: "SHA-256 hash tracking skips healthy unchanged packages, merges MCP servers without losing secrets, and runs automatic post-install audit."
    }
  ];

  const orbitalStage = document.getElementById("orbitalStage");
  const mascotTrigger = document.getElementById("mascotTrigger");
  const overdriveBtn = document.getElementById("overdriveBtn");
  const slateTake = document.getElementById("slateTake");
  const slateStack = document.getElementById("slateStack");
  const slateQuote = document.getElementById("slateQuote");
  const actTabs = Array.from(document.querySelectorAll(".act-tab"));
  let activeAct = 0;

  function triggerDirectorSlam() {
    if (mascotTrigger && !prefersReducedMotion) {
      mascotTrigger.classList.remove("is-cued");
      void mascotTrigger.offsetWidth;
      mascotTrigger.classList.add("is-cued");
    }
    if (orbitalStage) {
      const r = orbitalStage.getBoundingClientRect();
      spawnShockwave(r.left + r.width * 0.5, r.top + r.height * 0.42, "#D8FF3D");
    }
  }

  function selectAct(idx) {
    activeAct = idx % ACTS.length;
    const item = ACTS[activeAct];
    if (slateTake) slateTake.textContent = item.take;
    if (slateStack) slateStack.textContent = item.stack;
    if (slateQuote) slateQuote.textContent = item.quote;
    actTabs.forEach((btn, i) => {
      const on = i === activeAct;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-selected", String(on));
    });
    triggerDirectorSlam();
  }

  actTabs.forEach((btn) => {
    btn.addEventListener("click", () => selectAct(Number(btn.dataset.scene || 0)));
  });

  if (mascotTrigger) {
    mascotTrigger.addEventListener("click", () => selectAct(activeAct + 1));
  }

  if (overdriveBtn) {
    overdriveBtn.addEventListener("click", () => {
      selectAct(activeAct + 1);
      spawnShockwave(window.innerWidth * 0.35, window.innerHeight * 0.4, "#FF3D1F");
      spawnShockwave(window.innerWidth * 0.65, window.innerHeight * 0.55, "#D8FF3D");
      document.querySelectorAll("#heroTitle [data-scramble]").forEach(scrambleElement);
    });
  }

  if (orbitalStage && finePointer && !prefersReducedMotion) {
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let raf = 0;
    const loop = () => {
      cx += (tx - cx) * 0.12;
      cy += (ty - cy) * 0.12;
      orbitalStage.style.setProperty("--px", cx.toFixed(4));
      orbitalStage.style.setProperty("--py", cy.toFixed(4));
      if (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = 0;
      }
    };
    orbitalStage.addEventListener("pointermove", (e) => {
      const r = orbitalStage.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      ty = ((e.clientY - r.top) / r.height) * 2 - 1;
      if (!raf) raf = requestAnimationFrame(loop);
    });
    orbitalStage.addEventListener("pointerleave", () => {
      tx = 0;
      ty = 0;
      if (!raf) raf = requestAnimationFrame(loop);
    });
  }

  // 8. Interactive Command Reactor Tabs
  const deckTabs = Array.from(document.querySelectorAll(".deck-tab"));
  const reactorPanels = {
    vision: document.getElementById("panel-vision"),
    video: document.getElementById("panel-video"),
    physics: document.getElementById("panel-physics"),
    sync: document.getElementById("panel-sync")
  };

  deckTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const mode = tab.dataset.mode;
      deckTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      Object.entries(reactorPanels).forEach(([key, panel]) => {
        if (!panel) return;
        const show = key === mode;
        panel.hidden = !show;
        panel.classList.toggle("is-active", show);
      });
    });
  });

  // 8a. Vision OmniParser Sandbox Interaction
  const visionSandbox = document.getElementById("visionSandbox");
  const visionCrosshair = document.getElementById("visionCrosshair");
  const visionReadout = document.getElementById("visionReadout");
  const visionCycleBadge = document.getElementById("visionCycleBadge");
  const visionNodes = Array.from(document.querySelectorAll(".vision-node"));

  if (visionSandbox && visionCrosshair) {
    visionSandbox.addEventListener("pointermove", (e) => {
      const r = visionSandbox.getBoundingClientRect();
      const x = Math.round(e.clientX - r.left);
      const y = Math.round(e.clientY - r.top);
      visionSandbox.classList.add("is-tracking");
      visionCrosshair.style.left = `${x}px`;
      visionCrosshair.style.top = `${y}px`;
      if (visionReadout && !visionSandbox.dataset.locked) {
        visionReadout.textContent = `[OBSERVE] cursor=[${x}, ${y}] -> OmniParser CPU/ONNX ready to lock bounding box`;
      }
    });
    visionSandbox.addEventListener("pointerleave", () => {
      visionSandbox.classList.remove("is-tracking");
      delete visionSandbox.dataset.locked;
    });
  }

  visionNodes.forEach((node) => {
    node.addEventListener("click", () => {
      visionNodes.forEach((n) => n.classList.remove("is-locked"));
      node.classList.add("is-locked");
      const r = node.getBoundingClientRect();
      const pr = visionSandbox.getBoundingClientRect();
      const cx = Math.round(r.left - pr.left + r.width / 2);
      const cy = Math.round(r.top - pr.top + r.height / 2);
      if (visionSandbox) visionSandbox.dataset.locked = "1";
      if (visionCycleBadge) visionCycleBadge.textContent = "ACT -> VERIFY PASS";
      if (visionReadout) {
        visionReadout.textContent = `[LOCKED bbox center=(${cx}, ${cy})] -> ${node.dataset.label} -> screenshot verified OK`;
      }
    });
  });

  // 8b. Interactive Video Style Picker Demo
  const pickerOptions = Array.from(document.querySelectorAll(".picker-option"));
  const pickerOutput = document.getElementById("pickerOutput");
  pickerOptions.forEach((opt) => {
    opt.addEventListener("click", () => {
      pickerOptions.forEach((o) => o.classList.remove("is-picked"));
      opt.classList.add("is-picked");
      if (pickerOutput) {
        pickerOutput.replaceChildren();
        const strong = document.createElement("strong");
        strong.textContent = `Active Chain (${opt.dataset.preset}): `;
        pickerOutput.append(strong, document.createTextNode(opt.dataset.chain || ""));
      }
    });
  });

  // 8c. Spring Physics Lab (Buddy Robot Launchpad)
  const CURVES = {
    brutal: { pts: [0.22, 1.32, 0.36, 1], label: "cubic-bezier(0.22, 1.32, 0.36, 1)" },
    expo: { pts: [0.16, 1, 0.3, 1], label: "cubic-bezier(0.16, 1, 0.3, 1)" },
    elastic: { pts: [0.34, 1.56, 0.64, 1], label: "cubic-bezier(0.34, 1.56, 0.64, 1)" }
  };
  const curveBtns = Array.from(document.querySelectorAll(".curve-btn"));
  const curvePath = document.getElementById("curvePath");
  const curveDot = document.getElementById("curveDot");
  const curveBadge = document.getElementById("curveBadge");
  const durationSlider = document.getElementById("durationSlider");
  const durVal = document.getElementById("durVal");
  const buddyActor = document.getElementById("buddyActor");
  const jumpTriggerBtn = document.getElementById("jumpTriggerBtn");
  let activeCurve = "brutal";
  let activeDur = 520;

  function renderCurveSvg() {
    const c = CURVES[activeCurve];
    if (!c) return;
    if (curveBadge) curveBadge.textContent = c.label;
    if (durVal) durVal.textContent = `${activeDur}ms`;
    if (curvePath) {
      const [x1, y1, x2, y2] = c.pts;
      const px1 = (36 + x1 * 528).toFixed(1);
      const py1 = (184 - y1 * 148).toFixed(1);
      const px2 = (36 + x2 * 528).toFixed(1);
      const py2 = (184 - y2 * 148).toFixed(1);
      curvePath.setAttribute("d", `M36 184 C ${px1} ${py1}, ${px2} ${py2}, 564 36`);
    }
  }

  function fireBuddyJump() {
    if (!buddyActor || prefersReducedMotion) return;
    const c = CURVES[activeCurve];
    buddyActor.animate(
      [
        { transform: "translate3d(0, 0, 0) scale3d(1, 1, 1)" },
        { transform: "translate3d(0, 10px, 0) scale3d(1.16, 0.82, 1)", offset: 0.2 },
        { transform: "translate3d(0, -82px, 0) scale3d(0.9, 1.12, 1) rotate(-6deg)", offset: 0.56 },
        { transform: "translate3d(0, 5px, 0) scale3d(1.06, 0.94, 1)", offset: 0.84 },
        { transform: "translate3d(0, 0, 0) scale3d(1, 1, 1)" }
      ],
      { duration: activeDur, easing: c.label }
    );
    if (curveDot && curvePath) {
      const totalLen = curvePath.getTotalLength();
      const start = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - start) / activeDur);
        const pt = curvePath.getPointAtLength(totalLen * p);
        curveDot.setAttribute("cx", pt.x.toFixed(1));
        curveDot.setAttribute("cy", pt.y.toFixed(1));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  }

  curveBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCurve = btn.dataset.curve || "brutal";
      curveBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      renderCurveSvg();
      fireBuddyJump();
    });
  });

  if (durationSlider) {
    durationSlider.addEventListener("input", () => {
      activeDur = Number(durationSlider.value);
      renderCurveSvg();
    });
  }
  if (jumpTriggerBtn) jumpTriggerBtn.addEventListener("click", fireBuddyJump);
  if (buddyActor) buddyActor.addEventListener("click", fireBuddyJump);
  renderCurveSvg();

  // 8d. Incremental Sync Log Replay
  const replayAuditBtn = document.getElementById("replayAuditBtn");
  const syncLog = document.getElementById("syncLog");
  if (replayAuditBtn && syncLog) {
    replayAuditBtn.addEventListener("click", () => {
      const rows = Array.from(syncLog.querySelectorAll(".log-row"));
      rows.forEach((row, i) => {
        row.classList.remove("is-flash");
        setTimeout(() => {
          row.classList.add("is-flash");
          setTimeout(() => row.classList.remove("is-flash"), 420);
        }, i * 130);
      });
    });
  }

  // 9. Cross-Platform & AI Agent Auto-Setup Terminal Switcher
  const INSTALL_SNIPPETS = {
    agent: {
      base: "Clone https://github.com/Eugenewijaya/evid-skill, read AGENTS.md, run automatic setup for my OS (scripts/install.sh or scripts/install.ps1), merge MCP servers into ~/.gemini/antigravity/mcp_config.json without overwriting existing servers, and run scripts/doctor.py --audit-installed.",
      vision: "Clone https://github.com/Eugenewijaya/evid-skill, read AGENTS.md, run automatic setup WITH Vision & Desktop Control (python3 scripts/sync-update.py --with-vision), merge playwright + desktop-commander + mcp-playwright-extra into ~/.gemini/antigravity/mcp_config.json safely, and run scripts/doctor.py --audit-installed.",
      note: "Paste directly into Google Antigravity, Claude Code, Codex, or Cursor for zero-shot setup."
    },
    unix: {
      base: "git clone https://github.com/Eugenewijaya/evid-skill.git ~/evid-skill && bash ~/evid-skill/scripts/install.sh",
      vision: "git clone https://github.com/Eugenewijaya/evid-skill.git ~/evid-skill && bash ~/evid-skill/scripts/install.sh --with-vision",
      note: "Installs 30 skills + /evidskill commands + non-destructive MCP merge + auto-audit."
    },
    win: {
      base: "git clone https://github.com/Eugenewijaya/evid-skill.git \"$HOME\\evid-skill\"; & \"$HOME\\evid-skill\\scripts\\install.ps1\"",
      vision: "git clone https://github.com/Eugenewijaya/evid-skill.git \"$HOME\\evid-skill\"; & \"$HOME\\evid-skill\\scripts\\install.ps1\" -WithVision",
      note: "Windows PowerShell 5.1/7+ compatible. Sets up vision-control or C:\\ai-vision-tools when -WithVision is enabled."
    },
    update: {
      base: "cd ~/evid-skill && git pull --ff-only && python3 scripts/sync-update.py",
      vision: "cd ~/evid-skill && git pull --ff-only && python3 scripts/sync-update.py --with-vision",
      note: "SHA-256 incremental sync: skips all healthy unchanged packages, updates only new/modified modules + auto-audits."
    }
  };

  const osTabs = Array.from(document.querySelectorAll(".os-tab"));
  const installCodeBlock = document.getElementById("installCodeBlock");
  const installStatus = document.getElementById("installStatus");
  const copyInstallBtn = document.getElementById("copyInstallBtn");
  const visionFlagBtn = document.getElementById("visionFlagBtn");
  let activeOs = "agent";
  let includeVision = false;

  function renderInstallSnippet() {
    const spec = INSTALL_SNIPPETS[activeOs];
    if (!spec) return;
    if (installCodeBlock) installCodeBlock.textContent = includeVision ? spec.vision : spec.base;
    if (installStatus) installStatus.textContent = spec.note;
  }

  osTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeOs = tab.dataset.os || "agent";
      osTabs.forEach((t) => {
        const on = t === tab;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", String(on));
      });
      renderInstallSnippet();
    });
  });

  if (visionFlagBtn) {
    visionFlagBtn.addEventListener("click", () => {
      includeVision = !includeVision;
      visionFlagBtn.setAttribute("aria-pressed", String(includeVision));
      visionFlagBtn.textContent = includeVision ? "✓ --with-vision enabled" : "+ Add --with-vision";
      renderInstallSnippet();
    });
  }

  if (copyInstallBtn) {
    copyInstallBtn.addEventListener("click", async (e) => {
      const text = installCodeBlock ? installCodeBlock.textContent : "";
      try {
        await navigator.clipboard.writeText(text);
        copyInstallBtn.textContent = "Copied ✓";
        const r = copyInstallBtn.getBoundingClientRect();
        spawnShockwave(r.left + r.width / 2, r.top + r.height / 2, "#D8FF3D");
        setTimeout(() => {
          copyInstallBtn.textContent = "Copy";
        }, 1600);
      } catch {
        if (installStatus) installStatus.textContent = "Select and copy the command above.";
      }
    });
  }
  renderInstallSnippet();

  // 10. Scroll Reveal Observer
  const revealEls = Array.from(document.querySelectorAll("[data-reveal]"));
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-in"));
  }

  // 11. Master 118-Repository Live Explorer (XSS-safe DOM creation)
  const repoSearch = document.getElementById("repoSearch");
  const sortReposBtn = document.getElementById("sortReposBtn");
  const pillarBar = document.getElementById("pillarBar");
  const repoList = document.getElementById("repoList");
  const catalogCount = document.getElementById("catalogCount");
  const catalogStatus = document.getElementById("catalogStatus");
  const toggleAllReposBtn = document.getElementById("toggleAllReposBtn");
  const resetFiltersBtn = document.getElementById("resetFiltersBtn");
  const factRepos = document.getElementById("factRepos");

  let allRepos = [];
  let selectedPillar = "All";
  let sortByStars = false;
  let showAll = false;

  function safeGitHubUrl(raw) {
    return typeof raw === "string" && raw.startsWith("https://github.com/") ? raw : "#";
  }

  function formatStars(n) {
    const val = Number(n || 0);
    if (val >= 1000) return `${(val / 1000).toFixed(val >= 10000 ? 0 : 1)}k ★`;
    return `${val} ★`;
  }

  function renderCatalog() {
    if (!repoList || !catalogCount) return;
    const query = (repoSearch?.value || "").trim().toLowerCase();

    let filtered = allRepos.filter((r) => {
      if (selectedPillar !== "All" && r.pillar !== selectedPillar) return false;
      if (!query) return true;
      const hay = `${r.full_name} ${r.pillar} ${r.type} ${r.summary || ""} ${r.github_description || ""}`.toLowerCase();
      return hay.includes(query);
    });

    if (sortByStars) {
      filtered = [...filtered].sort((a, b) => Number(b.stars || 0) - Number(a.stars || 0));
    }

    const hasFilters = selectedPillar !== "All" || query.length > 0 || sortByStars;
    if (resetFiltersBtn) resetFiltersBtn.hidden = !hasFilters;

    const visible = showAll || query ? filtered : filtered.slice(0, 18);
    catalogCount.textContent = `Showing ${visible.length} of ${filtered.length} matching repositories (${allRepos.length} total verified)`;

    repoList.replaceChildren();

    if (filtered.length === 0) {
      if (catalogStatus) {
        catalogStatus.hidden = false;
        catalogStatus.textContent = `No repositories matched "${repoSearch.value}". Clear search or reset pillar filters.`;
      }
      if (toggleAllReposBtn) toggleAllReposBtn.hidden = true;
      return;
    }

    if (catalogStatus) catalogStatus.hidden = true;

    const frag = document.createDocumentFragment();
    visible.forEach((repo) => {
      const li = document.createElement("li");
      li.className = "repo-item";

      const head = document.createElement("div");
      head.className = "repo-head";

      const link = document.createElement("a");
      link.className = "repo-link";
      link.href = safeGitHubUrl(repo.url);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = repo.full_name;

      const stars = document.createElement("span");
      stars.className = "repo-stars";
      stars.textContent = formatStars(repo.stars);

      head.append(link, stars);

      const summary = document.createElement("p");
      summary.className = "repo-summary";
      summary.textContent = repo.summary || repo.github_description || "";

      const foot = document.createElement("div");
      foot.className = "repo-foot";

      const tags = document.createElement("div");
      tags.className = "repo-tags";

      [repo.pillar, repo.language || "Multi", repo.license || "OSS"].forEach((txt) => {
        const tag = document.createElement("span");
        tag.className = "repo-tag";
        tag.textContent = txt;
        tags.append(tag);
      });

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "repo-copy";
      copyBtn.textContent = "Copy Cmd";
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(repo.install_command || repo.url);
          copyBtn.textContent = "Copied ✓";
          setTimeout(() => { copyBtn.textContent = "Copy Cmd"; }, 1400);
        } catch {
          copyBtn.textContent = "Error";
        }
      });

      foot.append(tags, copyBtn);
      li.append(head, summary, foot);
      frag.append(li);
    });

    repoList.append(frag);

    if (toggleAllReposBtn) {
      if (!query && filtered.length > 18) {
        toggleAllReposBtn.hidden = false;
        toggleAllReposBtn.textContent = showAll ? "Show compact view (18)" : `Show all ${filtered.length} repositories`;
      } else {
        toggleAllReposBtn.hidden = true;
      }
    }
  }

  function renderPillarBar() {
    if (!pillarBar) return;
    const counts = new Map();
    allRepos.forEach((r) => counts.set(r.pillar, (counts.get(r.pillar) || 0) + 1));
    const pillars = ["All", ...Array.from(counts.keys())];

    pillarBar.replaceChildren();
    pillars.forEach((pillar) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `pillar-btn${pillar === selectedPillar ? " is-active" : ""}`;
      btn.textContent = pillar === "All" ? `All (${allRepos.length})` : `${pillar} (${counts.get(pillar)})`;
      btn.addEventListener("click", () => {
        selectedPillar = pillar;
        showAll = false;
        pillarBar.querySelectorAll(".pillar-btn").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        renderCatalog();
      });
      pillarBar.append(btn);
    });
  }

  if (repoSearch) repoSearch.addEventListener("input", () => renderCatalog());
  if (sortReposBtn) {
    sortReposBtn.addEventListener("click", () => {
      sortByStars = !sortByStars;
      sortReposBtn.setAttribute("aria-pressed", String(sortByStars));
      sortReposBtn.textContent = sortByStars ? "Sort: Most Stars ★" : "Sort: Default";
      renderCatalog();
    });
  }
  if (toggleAllReposBtn) {
    toggleAllReposBtn.addEventListener("click", () => {
      showAll = !showAll;
      renderCatalog();
    });
  }
  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener("click", () => {
      selectedPillar = "All";
      sortByStars = false;
      showAll = false;
      if (repoSearch) repoSearch.value = "";
      if (sortReposBtn) {
        sortReposBtn.setAttribute("aria-pressed", "false");
        sortReposBtn.textContent = "Sort: Default";
      }
      renderPillarBar();
      renderCatalog();
    });
  }

  fetch("./data/catalog.json")
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((data) => {
      allRepos = Array.isArray(data.repositories) ? data.repositories : [];
      if (factRepos && allRepos.length) factRepos.textContent = String(allRepos.length);
      renderPillarBar();
      renderCatalog();
    })
    .catch(() => {
      if (catalogCount) catalogCount.textContent = "Catalog unavailable offline.";
      if (catalogStatus) {
        catalogStatus.hidden = false;
        catalogStatus.textContent = "Serve docs/ via HTTP or GitHub Pages to browse all 118 verified repositories.";
      }
    });
})();
