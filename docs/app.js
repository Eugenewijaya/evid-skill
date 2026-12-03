(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Mobile drawer toggle
  const navToggle = document.getElementById("navToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  if (navToggle && mobileDrawer) {
    navToggle.addEventListener("click", () => {
      const open = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!open));
      mobileDrawer.hidden = open;
    });
    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        mobileDrawer.hidden = true;
      });
    });
  }

  // 2. Hero Cartoon Director Stage + Cel Animation Canvas
  const SCENES = [
    {
      take: "SCENE 01 / TAKE 01",
      stack: "unslop-anything + impeccable",
      quote: "Zero purple gradients. Run detect.js locally and verify every viewport before shipping."
    },
    {
      take: "SCENE 02 / TAKE 04",
      stack: "anidoodle + motion-design + cinetic",
      quote: "Squash-and-stretch arcs, ease-out-back overshoots, and pointer-tracked cel layers at 60fps."
    },
    {
      take: "SCENE 03 / TAKE 07",
      stack: "vibe-security-docs + strict CSP",
      quote: "4 pre-launch security documents audited, zero innerHTML injections, zero leaked API keys."
    },
    {
      take: "SCENE 04 / TAKE 10",
      stack: "install.sh + doctor.py",
      quote: "One /evidskill call syncs 30 skills incrementally, merges Vision/Desktop MCPs, enforces Video Style Picker, and runs auto-audit."
    }
  ];

  const directorStage = document.getElementById("directorStage");
  const mascotTrigger = document.getElementById("mascotTrigger");
  const directorCueBtn = document.getElementById("directorCueBtn");
  const slateTake = document.getElementById("slateTake");
  const slateStack = document.getElementById("slateStack");
  const slateQuote = document.getElementById("slateQuote");
  const sceneButtons = Array.from(document.querySelectorAll(".scene-btn"));
  let activeScene = 0;

  function triggerMascotBounce() {
    if (!mascotTrigger || prefersReducedMotion) return;
    mascotTrigger.classList.remove("is-cued");
    void mascotTrigger.offsetWidth;
    mascotTrigger.classList.add("is-cued");
  }

  function selectScene(index) {
    activeScene = index % SCENES.length;
    const item = SCENES[activeScene];
    if (slateTake) slateTake.textContent = item.take;
    if (slateStack) slateStack.textContent = item.stack;
    if (slateQuote) slateQuote.textContent = item.quote;
    sceneButtons.forEach((btn, i) => {
      const selected = i === activeScene;
      btn.classList.toggle("is-active", selected);
      btn.setAttribute("aria-selected", String(selected));
    });
    triggerMascotBounce();
  }

  sceneButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectScene(Number(btn.dataset.scene || 0));
    });
  });

  if (mascotTrigger) {
    mascotTrigger.addEventListener("click", () => {
      selectScene((activeScene + 1) % SCENES.length);
    });
  }

  if (directorCueBtn) {
    directorCueBtn.addEventListener("click", () => {
      selectScene((activeScene + 1) % SCENES.length);
    });
  }

  // Smooth pointer parallax on Hero Director Stage
  if (directorStage && !prefersReducedMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId = 0;

    const tickParallax = () => {
      curX += (targetX - curX) * 0.12;
      curY += (targetY - curY) * 0.12;
      directorStage.style.setProperty("--px", curX.toFixed(3));
      directorStage.style.setProperty("--py", curY.toFixed(3));
      if (Math.abs(targetX - curX) > 0.002 || Math.abs(targetY - curY) > 0.002) {
        rafId = requestAnimationFrame(tickParallax);
      } else {
        rafId = 0;
      }
    };

    directorStage.addEventListener("pointermove", (e) => {
      const rect = directorStage.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      if (!rafId) rafId = requestAnimationFrame(tickParallax);
    }, { passive: true });

    directorStage.addEventListener("pointerleave", () => {
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = requestAnimationFrame(tickParallax);
    }, { passive: true });
  }

  // Cel Animation Canvas Sparks & Keyframe Arcs
  const celCanvas = document.getElementById("celCanvas");
  if (celCanvas && !prefersReducedMotion) {
    const ctx = celCanvas.getContext("2d");
    const sparks = Array.from({ length: 14 }, (_, i) => ({
      angle: (i / 14) * Math.PI * 2,
      radius: 90 + (i % 4) * 32,
      speed: 0.006 + (i % 3) * 0.003,
      size: 2.5 + (i % 3) * 1.4
    }));
    let width = 0;
    let height = 0;
    let visible = true;

    const resizeCanvas = () => {
      const rect = celCanvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      celCanvas.width = Math.max(1, Math.floor(width * dpr));
      celCanvas.height = Math.max(1, Math.floor(height * dpr));
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting;
      });
      io.observe(celCanvas);
    }

    const drawCelFrame = () => {
      if (ctx && visible && width > 0 && height > 0) {
        ctx.clearRect(0, 0, width, height);
        const cx = width * 0.54;
        const cy = height * 0.42;

        // Subtle hand-drawn registration arc
        ctx.beginPath();
        ctx.strokeStyle = "rgba(199, 59, 22, 0.24)";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([6, 8]);
        ctx.arc(cx, cy, Math.min(width, height) * 0.31, 0.2, Math.PI * 1.45);
        ctx.stroke();
        ctx.setLineDash([]);

        // Orbiting cel keyframes
        sparks.forEach((s, idx) => {
          s.angle += s.speed;
          const x = cx + Math.cos(s.angle) * s.radius * 1.15;
          const y = cy + Math.sin(s.angle) * s.radius * 0.72;
          ctx.fillStyle = idx % 3 === 0 ? "#C73B16" : "rgba(17, 19, 28, 0.24)";
          ctx.beginPath();
          if (idx % 4 === 0) {
            // 4-point cartoon star spark
            ctx.moveTo(x, y - s.size * 1.8);
            ctx.lineTo(x + s.size * 0.6, y - s.size * 0.6);
            ctx.lineTo(x + s.size * 1.8, y);
            ctx.lineTo(x + s.size * 0.6, y + s.size * 0.6);
            ctx.lineTo(x, y + s.size * 1.8);
            ctx.lineTo(x - s.size * 0.6, y + s.size * 0.6);
            ctx.lineTo(x - s.size * 1.8, y);
            ctx.lineTo(x - s.size * 0.6, y - s.size * 0.6);
            ctx.closePath();
          } else {
            ctx.arc(x, y, s.size, 0, Math.PI * 2);
          }
          ctx.fill();
        });
      }
      requestAnimationFrame(drawCelFrame);
    };
    requestAnimationFrame(drawCelFrame);
  }

  // 3. Companion Buddy Physics Workshop
  const ARCHETYPES = {
    playful: { bezier: [0.22, 1.24, 0.36, 1], label: "cubic-bezier(0.22, 1.24, 0.36, 1)" },
    premium: { bezier: [0.22, 1, 0.36, 1], label: "cubic-bezier(0.22, 1, 0.36, 1)" },
    energetic: { bezier: [0.16, 1, 0.3, 1], label: "cubic-bezier(0.16, 1, 0.3, 1)" }
  };

  let currentArch = "playful";
  let currentDur = 580;
  let buddyOnRight = false;

  const buddyArena = document.getElementById("buddyArena");
  const buddyActor = document.getElementById("buddyActor");
  const buddyShadow = document.getElementById("buddyShadow");
  const curveBadge = document.getElementById("curveBadge");
  const durBadge = document.getElementById("durBadge");
  const durationSlider = document.getElementById("durationSlider");
  const durationReadout = document.getElementById("durationReadout");
  const jumpTriggerBtn = document.getElementById("jumpTriggerBtn");
  const archButtons = Array.from(document.querySelectorAll(".arch-btn"));
  const curvePath = document.getElementById("curvePath");
  const handleLine1 = document.getElementById("handleLine1");
  const handleLine2 = document.getElementById("handleLine2");
  const handleDot1 = document.getElementById("handleDot1");
  const handleDot2 = document.getElementById("handleDot2");

  function updateCurveDiagram() {
    const [x1, y1, x2, y2] = ARCHETYPES[currentArch].bezier;
    const sx = (v) => 10 + v * 100;
    const sy = (v) => 110 - v * 100;
    const p1x = sx(x1).toFixed(1);
    const p1y = sy(y1).toFixed(1);
    const p2x = sx(x2).toFixed(1);
    const p2y = sy(y2).toFixed(1);

    if (curvePath) curvePath.setAttribute("d", `M 10 110 C ${p1x} ${p1y}, ${p2x} ${p2y}, 110 10`);
    if (handleLine1) {
      handleLine1.setAttribute("x2", p1x);
      handleLine1.setAttribute("y2", p1y);
    }
    if (handleLine2) {
      handleLine2.setAttribute("x2", p2x);
      handleLine2.setAttribute("y2", p2y);
    }
    if (handleDot1) {
      handleDot1.setAttribute("cx", p1x);
      handleDot1.setAttribute("cy", p1y);
    }
    if (handleDot2) {
      handleDot2.setAttribute("cx", p2x);
      handleDot2.setAttribute("cy", p2y);
    }
    if (curveBadge) curveBadge.textContent = ARCHETYPES[currentArch].label;
    if (durBadge) durBadge.textContent = `${currentDur} ms`;
    if (durationReadout) durationReadout.textContent = `${currentDur} ms`;
  }

  function runBuddyHop() {
    if (!buddyActor || !buddyArena) return;
    buddyOnRight = !buddyOnRight;
    const maxShift = Math.max(80, buddyArena.clientWidth - 210);
    const targetX = buddyOnRight ? maxShift : 0;

    if (prefersReducedMotion) {
      buddyActor.style.transform = `translate3d(${targetX}px, 0, 0)`;
      if (buddyShadow) buddyShadow.style.transform = `translate3d(${targetX}px, 0, 0)`;
      return;
    }

    const ease = ARCHETYPES[currentArch].label;
    const startX = buddyOnRight ? 0 : maxShift;

    buddyActor.animate(
      [
        { transform: `translate3d(${startX}px, 0, 0) scale(1, 1)` },
        { transform: `translate3d(${startX}px, 6px, 0) scale(1.12, 0.86)`, offset: 0.14 },
        { transform: `translate3d(${(startX + targetX) * 0.5}px, -110px, 0) scale(0.92, 1.09) rotate(${buddyOnRight ? 7 : -7}deg)`, offset: 0.52 },
        { transform: `translate3d(${targetX}px, 5px, 0) scale(1.1, 0.88)`, offset: 0.85 },
        { transform: `translate3d(${targetX}px, 0, 0) scale(1, 1)` }
      ],
      {
        duration: currentDur,
        easing: ease,
        fill: "forwards"
      }
    );

    if (buddyShadow) {
      buddyShadow.animate(
        [
          { transform: `translate3d(${startX}px, 0, 0) scaleX(1)`, opacity: 0.9 },
          { transform: `translate3d(${(startX + targetX) * 0.5}px, 0, 0) scaleX(0.65)`, opacity: 0.45, offset: 0.52 },
          { transform: `translate3d(${targetX}px, 0, 0) scaleX(1)`, opacity: 0.9 }
        ],
        {
          duration: currentDur,
          easing: ease,
          fill: "forwards"
        }
      );
    }
  }

  archButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentArch = btn.dataset.arch || "playful";
      archButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-selected", active);
        b.setAttribute("aria-pressed", String(active));
      });
      updateCurveDiagram();
      runBuddyHop();
    });
  });

  if (durationSlider) {
    durationSlider.addEventListener("input", () => {
      currentDur = Number(durationSlider.value);
      updateCurveDiagram();
    });
  }

  if (jumpTriggerBtn) jumpTriggerBtn.addEventListener("click", runBuddyHop);
  if (buddyActor) buddyActor.addEventListener("click", runBuddyHop);
  updateCurveDiagram();

  // 4. Cross-Platform Installer Tabs & Clipboard
  const INSTALL_SNIPPETS = {
    unix: {
      cmd: "git clone https://github.com/Eugenewijaya/evid-skill.git && bash evid-skill/scripts/install.sh",
      note: "Smart incremental sync: skips healthy unchanged modules, installs/updates only diffs, merges MCPs non-destructively, and runs auto-audit."
    },
    win: {
      cmd: "git clone https://github.com/Eugenewijaya/evid-skill.git; .\\evid-skill\\scripts\\install.ps1",
      note: "PowerShell 5.1/7+ compatible. Copies skills, 7 MCP profiles, and 4 security doc templates automatically."
    },
    doctor: {
      cmd: "python3 evid-skill/scripts/doctor.py && node evid-skill/skills/unslop-anything/scripts/detect.js evid-skill/docs --platform web",
      note: "Deterministic verification: checks 118-repo catalog deduplication, valid frontmatter, valid MCP JSON & 33 UI slop rules."
    }
  };

  const osTabs = Array.from(document.querySelectorAll(".os-tab"));
  const installCodeBlock = document.getElementById("installCodeBlock");
  const installStatus = document.getElementById("installStatus");
  const copyInstallBtn = document.getElementById("copyInstallBtn");
  let activeOs = "unix";

  osTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeOs = tab.dataset.os || "unix";
      osTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      if (installCodeBlock) installCodeBlock.textContent = INSTALL_SNIPPETS[activeOs].cmd;
      if (installStatus) installStatus.textContent = INSTALL_SNIPPETS[activeOs].note;
    });
  });

  if (copyInstallBtn) {
    copyInstallBtn.addEventListener("click", async () => {
      const text = INSTALL_SNIPPETS[activeOs].cmd;
      try {
        await navigator.clipboard.writeText(text);
        copyInstallBtn.textContent = "Copied";
        setTimeout(() => {
          copyInstallBtn.textContent = "Copy";
        }, 1600);
      } catch {
        if (installStatus) installStatus.textContent = "Select and copy the command above.";
      }
    });
  }

  // 5. Master 118-Repository Explorer (XSS-safe DOM rendering)
  const repoSearch = document.getElementById("repoSearch");
  const pillarBar = document.getElementById("pillarBar");
  const repoList = document.getElementById("repoList");
  const catalogCount = document.getElementById("catalogCount");
  const catalogStatus = document.getElementById("catalogStatus");
  const toggleAllReposBtn = document.getElementById("toggleAllReposBtn");
  const resetFiltersBtn = document.getElementById("resetFiltersBtn");
  const factRepos = document.getElementById("factRepos");

  let allRepos = [];
  let selectedPillar = "All";
  let showAll = false;

  function safeGitHubUrl(raw) {
    if (typeof raw === "string" && raw.startsWith("https://github.com/")) {
      return raw;
    }
    return "#";
  }

  function formatStars(n) {
    const val = Number(n || 0);
    if (val >= 1000) return `${(val / 1000).toFixed(val >= 10000 ? 0 : 1)}k ★`;
    return `${val} ★`;
  }

  function renderCatalog() {
    if (!repoList || !catalogCount) return;
    const query = (repoSearch?.value || "").trim().toLowerCase();

    const filtered = allRepos.filter((r) => {
      const matchesPillar = selectedPillar === "All" || r.pillar === selectedPillar;
      if (!matchesPillar) return false;
      if (!query) return true;
      const hay = `${r.full_name} ${r.pillar} ${r.type} ${r.summary || ""} ${r.github_description || ""}`.toLowerCase();
      return hay.includes(query);
    });

    const isFiltered = selectedPillar !== "All" || query.length > 0;
    if (resetFiltersBtn) resetFiltersBtn.hidden = !isFiltered;

    const visibleLimit = showAll || isFiltered ? filtered.length : 15;
    const slice = filtered.slice(0, visibleLimit);

    repoList.replaceChildren();

    if (slice.length === 0) {
      if (catalogStatus) {
        catalogStatus.hidden = false;
        catalogStatus.textContent = "No repositories match your current filter. Try resetting filters or searching another keyword.";
      }
      catalogCount.textContent = `0 of ${allRepos.length} repositories shown`;
      if (toggleAllReposBtn) toggleAllReposBtn.hidden = true;
      return;
    }

    if (catalogStatus) catalogStatus.hidden = true;
    catalogCount.textContent = `Showing ${slice.length} of ${filtered.length} matching repositories (${allRepos.length} total verified)`;

    if (toggleAllReposBtn) {
      toggleAllReposBtn.hidden = isFiltered || filtered.length <= 15;
      toggleAllReposBtn.textContent = showAll ? "Collapse to top 15" : `Show all ${filtered.length} repositories`;
    }

    const fragment = document.createDocumentFragment();
    slice.forEach((repo) => {
      const li = document.createElement("li");
      li.className = "repo-row";

      const main = document.createElement("div");
      main.className = "repo-main";

      const titleLine = document.createElement("div");
      titleLine.className = "repo-title-line";

      const link = document.createElement("a");
      link.className = "repo-link";
      link.href = safeGitHubUrl(repo.url);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = repo.full_name;

      const pillarLabel = document.createElement("span");
      pillarLabel.className = "repo-pillar";
      pillarLabel.textContent = repo.pillar;

      titleLine.append(link, pillarLabel);

      const summary = document.createElement("p");
      summary.className = "repo-summary";
      summary.textContent = repo.summary || repo.github_description || "Verified open-source repository";

      main.append(titleLine, summary);

      const stats = document.createElement("div");
      stats.className = "repo-stats";

      const typeBadge = document.createElement("span");
      typeBadge.className = "repo-type";
      typeBadge.textContent = repo.type || "Tool";

      const stars = document.createElement("span");
      stars.textContent = formatStars(repo.stars);

      stats.append(typeBadge, stars);

      const actions = document.createElement("div");
      actions.className = "repo-actions";

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "repo-copy-btn";
      copyBtn.textContent = "Copy CLI";
      copyBtn.addEventListener("click", async () => {
        const cmd = repo.install_command || `git clone ${safeGitHubUrl(repo.url)}.git`;
        try {
          await navigator.clipboard.writeText(cmd);
          copyBtn.textContent = "Copied";
          setTimeout(() => {
            copyBtn.textContent = "Copy CLI";
          }, 1400);
        } catch {
          copyBtn.textContent = "See Repo";
        }
      });

      actions.appendChild(copyBtn);
      li.append(main, stats, actions);
      fragment.appendChild(li);
    });

    repoList.appendChild(fragment);
  }

  function renderPillarBar() {
    if (!pillarBar) return;
    const counts = new Map();
    counts.set("All", allRepos.length);
    allRepos.forEach((r) => {
      counts.set(r.pillar, (counts.get(r.pillar) || 0) + 1);
    });

    pillarBar.replaceChildren();
    counts.forEach((count, name) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pillar-btn" + (selectedPillar === name ? " is-active" : "");
      btn.textContent = `${name} (${count})`;
      btn.addEventListener("click", () => {
        selectedPillar = name;
        showAll = false;
        const url = new URL(window.location.href);
        if (name === "All") url.searchParams.delete("pillar");
        else url.searchParams.set("pillar", name);
        window.history.replaceState(null, "", url);
        renderPillarBar();
        renderCatalog();
      });
      pillarBar.appendChild(btn);
    });
  }

  if (repoSearch) {
    repoSearch.addEventListener("input", () => {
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
      if (repoSearch) repoSearch.value = "";
      showAll = false;
      const url = new URL(window.location.href);
      url.searchParams.delete("pillar");
      window.history.replaceState(null, "", url);
      renderPillarBar();
      renderCatalog();
    });
  }

  async function loadCatalog() {
    try {
      const resp = await fetch("./data/catalog.json");
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      allRepos = Array.isArray(data.repositories) ? data.repositories : [];
      if (factRepos) factRepos.textContent = String(allRepos.length);

      const urlPillar = new URL(window.location.href).searchParams.get("pillar");
      if (urlPillar && allRepos.some((r) => r.pillar === urlPillar)) {
        selectedPillar = urlPillar;
      }

      renderPillarBar();
      renderCatalog();
    } catch (err) {
      if (catalogCount) catalogCount.textContent = "Unable to load catalog";
      if (catalogStatus) {
        catalogStatus.hidden = false;
        catalogStatus.textContent = "Could not load catalog/repos-master.json. Serve via HTTP or GitHub Pages to browse all 118 verified repositories.";
      }
    }
  }

  loadCatalog();
})();
