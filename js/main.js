/**
 * Editorial Portfolio Controller
 * - Dedicated 7-project visual index grid (01-07)
 * - Persistent interactive project switcher bar + Prev/Next + Back to All Projects
 * - URL hash state so visitors never lose their place
 * - Inline photo/video/APK/FoG-simulator stages & full-screen lightbox
 */

(function () {
  const indexGrid = document.getElementById("projectIndexGrid");
  const container = document.getElementById("caseStudiesContainer");
  const switcherNumbers = document.getElementById("switcherNumbers");
  const switcherPos = document.getElementById("switcherPos");
  const visibleCountBadge = document.getElementById("visibleCountBadge");
  const totalProjectsCount = document.getElementById("totalProjectsCount");
  const navCurrentProject = document.getElementById("navCurrentProject");
  const filterTabs = document.querySelectorAll(".filter-tab");
  const prevBtn = document.getElementById("prevProjectBtn");
  const nextBtn = document.getElementById("nextProjectBtn");
  const bottomPrevBtn = document.getElementById("bottomPrevBtn");
  const bottomNextBtn = document.getElementById("bottomNextBtn");
  const scrollProgress = document.getElementById("scrollProgress");
  const yearEl = document.getElementById("currentYear");

  // Lightbox elements
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  // Sort projects 01 -> 07 so the index and switcher are always in clear numerical order
  const ALL_PROJECTS = [...(window.PROJECTS || [])].sort(
    (a, b) => Number(a.number) - Number(b.number)
  );

  let currentFilter = "all";
  let activeProjectId = ALL_PROJECTS[0] ? ALL_PROJECTS[0].id : null;
  let lightboxItems = [];
  let lightboxIndex = 0;

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
  if (totalProjectsCount) {
    totalProjectsCount.textContent = String(ALL_PROJECTS.length);
  }

  // Subtle top scroll-progress hairline
  window.addEventListener(
    "scroll",
    () => {
      if (!scrollProgress) return;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - doc.clientHeight;
      const pct = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
      scrollProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    },
    { passive: true }
  );

  function getFilteredProjects() {
    return ALL_PROJECTS.filter(
      (p) => currentFilter === "all" || p.category === currentFilter
    );
  }

  function renderIndexGrid() {
    const list = getFilteredProjects();
    if (visibleCountBadge) {
      visibleCountBadge.textContent = `${list.length} PROJECT${list.length === 1 ? "" : "S"}`;
    }

    indexGrid.innerHTML = list
      .map(
        (p) => `
        <button
          type="button"
          class="index-card ${p.id === activeProjectId ? "is-active" : ""}"
          data-select-project="${p.id}"
          aria-pressed="${p.id === activeProjectId ? "true" : "false"}"
        >
          <div class="index-card-thumb">
            <img src="${p.thumbnail}" alt="${p.thumbnailAlt || p.title}" loading="lazy" />
            <span class="index-card-num">${p.number}</span>
          </div>
          <div class="index-card-body">
            <span class="index-card-cat">${p.categoryLabel}</span>
            <span class="index-card-title">${p.title}</span>
          </div>
        </button>
      `
      )
      .join("");

    indexGrid.querySelectorAll("[data-select-project]").forEach((card) => {
      card.addEventListener("click", () => {
        selectProject(card.getAttribute("data-select-project"), true);
      });
    });
  }

  function renderSwitcherBar() {
    const idx = ALL_PROJECTS.findIndex((p) => p.id === activeProjectId);
    const active = ALL_PROJECTS[idx] || ALL_PROJECTS[0];
    if (!active) return;

    switcherNumbers.innerHTML = ALL_PROJECTS.map(
      (p) => `
        <button
          type="button"
          class="switcher-pill ${p.id === active.id ? "active" : ""}"
          data-switch-project="${p.id}"
          title="${p.number} — ${p.title}"
          aria-selected="${p.id === active.id ? "true" : "false"}"
        >
          ${p.number}
        </button>
      `
    ).join("");

    switcherNumbers.querySelectorAll("[data-switch-project]").forEach((pill) => {
      pill.addEventListener("click", () => {
        selectProject(pill.getAttribute("data-switch-project"), true);
      });
    });

    if (switcherPos) {
      switcherPos.textContent = `${idx + 1} / ${ALL_PROJECTS.length}`;
    }
    if (navCurrentProject) {
      navCurrentProject.textContent = `Viewing ${active.number}`;
    }
  }

  function renderStageMedia(item) {
    if (item.type === "video") {
      const posterAttr = item.poster ? `poster="${item.poster}"` : "";
      return `
        <video controls preload="metadata" playsinline ${posterAttr}>
          <source src="${item.src}" type="video/mp4" />
          Your browser does not support HTML5 video playback.
        </video>
      `;
    }
    if (item.type === "app") {
      return `
        <div class="apk-emulator">
          <div class="phone-bezel">
            <div class="phone-notch" aria-hidden="true"></div>
            <iframe
              src="${item.src}"
              title="${item.caption}"
              class="phone-screen"
              loading="lazy"
            ></iframe>
          </div>
          <div class="apk-side-panel">
            <span class="mono-label">LIVE ANDROID APK DEMO</span>
            <h4>${item.appTitle || "Interactive App"}</h4>
            <p>${item.appNote || "Running the extracted APK interface directly in your browser."}</p>
            <div class="apk-actions">
              <button type="button" class="apk-btn" onclick="this.closest('.apk-emulator').querySelector('iframe').src='${item.src}'">↻ Reload App</button>
              ${item.apkDownload ? `<a href="${item.apkDownload}" download class="apk-btn apk-btn-primary">↓ Download APK</a>` : ""}
            </div>
          </div>
        </div>
      `;
    }
    return `<img src="${item.src}" alt="${item.caption}" data-zoomable="true" />`;
  }

  function countMediaSummary(media) {
    const photos = media.filter((m) => m.type === "image").length;
    const videos = media.filter((m) => m.type === "video").length;
    const apps = media.filter((m) => m.type === "app").length;
    const parts = [];
    if (apps) parts.push(`${apps} LIVE APP`);
    if (photos) parts.push(`${photos} PHOTO${photos > 1 ? "S" : ""}`);
    if (videos) parts.push(`${videos} VIDEO${videos > 1 ? "S" : ""}`);
    return parts.join(" · ");
  }

  function renderFogSimulator() {
    return `
      <div class="fog-sim" data-fog-sim>
        <div class="fog-sim-head">
          <div>
            <span class="mono-label">INTERACTIVE SYSTEM FLOW · GAITSENSE + DE-FOG</span>
            <h4>Simulate Gait Classification &amp; Vibration Cueing</h4>
          </div>
          <div class="fog-sim-tabs" role="tablist" aria-label="Gait state selector">
            <button type="button" class="fog-tab active" data-fog-state="normal">No Freeze (1)</button>
            <button type="button" class="fog-tab" data-fog-state="prefreeze">Pre-FoG Alert</button>
            <button type="button" class="fog-tab" data-fog-state="freeze">FoG Detected (2)</button>
          </div>
        </div>
        <div class="fog-sim-grid">
          <div class="fog-metric">
            <span class="fog-metric-label">EMG Effort (BioAmp)</span>
            <span class="fog-metric-val" data-fog-emg>Normal Stride Rhythm</span>
          </div>
          <div class="fog-metric">
            <span class="fog-metric-label">IMU Motion (nRF52840)</span>
            <span class="fog-metric-val" data-fog-imu>Continuous Forward Gait</span>
          </div>
          <div class="fog-metric">
            <span class="fog-metric-label">Shoe Sole Cueing</span>
            <span class="fog-metric-val" data-fog-cue>Standby (0 Hz)</span>
          </div>
          <div class="fog-metric">
            <span class="fog-metric-label">FogPred App Guidance</span>
            <span class="fog-metric-val" data-fog-app>Steady Walking — Logged</span>
          </div>
        </div>
      </div>
    `;
  }

  function renderActiveCaseStudy() {
    const idx = ALL_PROJECTS.findIndex((p) => p.id === activeProjectId);
    const project = ALL_PROJECTS[idx] || ALL_PROJECTS[0];
    if (!project) return;

    const firstItem = project.media[0];
    const layoutClass = idx % 2 === 0 ? "layout-split" : "layout-showcase";

    container.innerHTML = `
      <article class="case-study ${layoutClass}" id="project-${project.id}">
        <header class="case-header">
          <div class="case-index">${project.number}</div>
          <div class="case-title-block">
            <span class="mono-label">${project.categoryLabel}</span>
            <h2>${project.title}</h2>
            <p class="case-subtitle">${project.subtitle}</p>
          </div>
          <span class="case-year-pill">${project.year}</span>
        </header>

        <div class="case-media-workspace">
          <div class="media-stage-wrap">
            <div class="media-stage" data-stage-for="${project.id}">
              ${renderStageMedia(firstItem)}
            </div>
            <div class="stage-toolbar">
              <span class="stage-caption" data-caption-for="${project.id}">${firstItem.caption}</span>
              <button
                type="button"
                class="fullscreen-btn"
                data-fullscreen-for="${project.id}"
                ${firstItem.type !== "image" ? "hidden" : ""}
              >
                Expand Fullscreen ↗
              </button>
            </div>
          </div>

          <aside class="media-rail" aria-label="Project media gallery">
            <div class="rail-heading">
              <span>MEDIA ARCHIVE</span>
              <span>${countMediaSummary(project.media)}</span>
            </div>
            <div class="rail-grid">
              ${project.media
                .map((item, mIdx) => {
                  if (item.type === "app") {
                    return `
                    <button
                      type="button"
                      class="rail-item ${mIdx === 0 ? "active" : ""}"
                      data-project="${project.id}"
                      data-index="${mIdx}"
                      aria-label="Launch interactive app demo: ${item.caption}"
                    >
                      <span class="rail-app-tile">
                        <span class="rail-app-badge">APK</span>
                        <span>LIVE DEMO</span>
                      </span>
                    </button>
                  `;
                  }
                  return item.type === "video"
                    ? `
                    <button
                      type="button"
                      class="rail-item ${mIdx === 0 ? "active" : ""}"
                      data-project="${project.id}"
                      data-index="${mIdx}"
                      aria-label="Play video ${mIdx + 1}: ${item.caption}"
                    >
                      ${item.poster ? `<img src="${item.poster}" alt="${item.caption}" loading="lazy" />` : ""}
                      <span class="rail-video-overlay">
                        <span class="rail-video-play">▶</span>
                        <span>VIDEO</span>
                      </span>
                    </button>
                  `
                    : `
                    <button
                      type="button"
                      class="rail-item ${mIdx === 0 ? "active" : ""}"
                      data-project="${project.id}"
                      data-index="${mIdx}"
                      aria-label="View photo ${mIdx + 1}: ${item.caption}"
                    >
                      <img src="${item.src}" alt="${item.caption}" loading="lazy" />
                    </button>
                  `;
                })
                .join("")}
            </div>
          </aside>
        </div>

        <div class="case-body">
          <div class="case-narrative">
            ${project.interactiveWidget === "fog-simulator" ? renderFogSimulator() : ""}
            <div class="narrative-block">
              <h3>01 / Technical Overview</h3>
              <p>${project.details.background}</p>
            </div>
            <div class="narrative-block">
              <h3>02 / Engineering Architecture &amp; Method</h3>
              <p>${project.details.method}</p>
            </div>
            <div class="narrative-block">
              <h3>03 / Results &amp; Operation</h3>
              <p>${project.details.results}</p>
            </div>
            <div class="tech-tags" aria-label="Hardware and technologies used">
              ${project.tags.map((t) => `<span class="tech-tag">${t}</span>`).join("")}
            </div>
          </div>

          <div class="spec-panel">
            <div class="spec-panel-head">
              <h3>Hardware &amp; Technical Specifications</h3>
              <span class="mono-label">VERIFIED</span>
            </div>
            <table class="spec-table">
              <tbody>
                ${project.details.specs
                  .map(
                    (s) => `
                  <tr>
                    <th>${s.key}</th>
                    <td>${s.value}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      </article>
    `;

    bindCaseStudyEvents();
  }

  function detectPortraitStage(stage) {
    const vid = stage.querySelector("video");
    if (vid) {
      const check = () => {
        if (vid.videoHeight > vid.videoWidth) stage.classList.add("is-portrait");
      };
      if (vid.readyState >= 1) check();
      else vid.addEventListener("loadedmetadata", check, { once: true });
      return;
    }
    const img = stage.querySelector("img");
    if (img) {
      const checkImg = () => {
        if (img.naturalHeight > img.naturalWidth * 1.05) stage.classList.add("is-portrait");
      };
      if (img.complete) checkImg();
      else img.addEventListener("load", checkImg, { once: true });
    }
  }

  function bindCaseStudyEvents() {
    document.querySelectorAll(".rail-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const projectId = btn.getAttribute("data-project");
        const index = Number(btn.getAttribute("data-index"));
        const project = ALL_PROJECTS.find((p) => p.id === projectId);
        if (!project) return;

        const item = project.media[index];
        const stage = document.querySelector(`[data-stage-for="${projectId}"]`);
        const caption = document.querySelector(`[data-caption-for="${projectId}"]`);
        const fsBtn = document.querySelector(`[data-fullscreen-for="${projectId}"]`);

        document
          .querySelectorAll(`.rail-item[data-project="${projectId}"]`)
          .forEach((el) => el.classList.remove("active"));
        btn.classList.add("active");

        stage.classList.remove("is-portrait");
        stage.innerHTML = renderStageMedia(item);
        stage.setAttribute("data-active-index", String(index));
        caption.textContent = item.caption;
        fsBtn.hidden = item.type !== "image";
        detectPortraitStage(stage);
      });
    });

    document.querySelectorAll(".media-stage").forEach(detectPortraitStage);

    document.querySelectorAll(".fullscreen-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const projectId = btn.getAttribute("data-fullscreen-for");
        const stage = document.querySelector(`[data-stage-for="${projectId}"]`);
        const activeIdx = Number(stage.getAttribute("data-active-index") || 0);
        openLightboxForProject(projectId, activeIdx);
      });
    });

    document.querySelectorAll(".media-stage").forEach((stage) => {
      stage.addEventListener("click", (e) => {
        if (e.target && e.target.getAttribute("data-zoomable") === "true") {
          const projectId = stage.getAttribute("data-stage-for");
          const activeIdx = Number(stage.getAttribute("data-active-index") || 0);
          openLightboxForProject(projectId, activeIdx);
        }
      });
    });

    const fogStates = {
      normal: {
        emg: "Normal Stride Rhythm",
        imu: "Continuous Forward Gait",
        cue: "Standby (0 Hz)",
        app: "Steady Walking — Logged",
        tone: "normal"
      },
      prefreeze: {
        emg: "Elevated Muscle Effort",
        imu: "Stride Decelerating",
        cue: "Pre-Cue Ready (60 Hz)",
        app: "Caution: Slow & Steady Step",
        tone: "warn"
      },
      freeze: {
        emg: "High Attempted Contraction",
        imu: "Zero Forward Progression",
        cue: "ACTIVE: 90 Hz Rhythmic Pulse",
        app: "FoG Alert: Pause, Relax & Step",
        tone: "alert"
      }
    };

    document.querySelectorAll("[data-fog-sim]").forEach((sim) => {
      sim.querySelectorAll("[data-fog-state]").forEach((tab) => {
        tab.addEventListener("click", () => {
          const key = tab.getAttribute("data-fog-state");
          const s = fogStates[key];
          if (!s) return;
          sim.querySelectorAll("[data-fog-state]").forEach((t) => t.classList.remove("active"));
          tab.classList.add("active");
          sim.setAttribute("data-tone", s.tone);
          sim.querySelector("[data-fog-emg]").textContent = s.emg;
          sim.querySelector("[data-fog-imu]").textContent = s.imu;
          sim.querySelector("[data-fog-cue]").textContent = s.cue;
          sim.querySelector("[data-fog-app]").textContent = s.app;
        });
      });
    });
  }

  function selectProject(projectId, scrollToStudy = false) {
    if (!ALL_PROJECTS.some((p) => p.id === projectId)) return;
    activeProjectId = projectId;
    history.replaceState(null, "", `#${projectId}`);
    renderIndexGrid();
    renderSwitcherBar();
    renderActiveCaseStudy();

    if (scrollToStudy) {
      const target = document.getElementById("projectSwitcherBar");
      if (target) {
        const y = target.getBoundingClientRect().top + window.scrollY - 64;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
    }
  }

  function stepProject(delta) {
    const idx = ALL_PROJECTS.findIndex((p) => p.id === activeProjectId);
    const nextIdx = (idx + delta + ALL_PROJECTS.length) % ALL_PROJECTS.length;
    selectProject(ALL_PROJECTS[nextIdx].id, true);
  }

  if (prevBtn) prevBtn.addEventListener("click", () => stepProject(-1));
  if (nextBtn) nextBtn.addEventListener("click", () => stepProject(1));
  if (bottomPrevBtn) bottomPrevBtn.addEventListener("click", () => stepProject(-1));
  if (bottomNextBtn) bottomNextBtn.addEventListener("click", () => stepProject(1));

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      filterTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      currentFilter = tab.getAttribute("data-filter");
      renderIndexGrid();
    });
  });

  // Lightbox
  function openLightboxForProject(projectId, activeMediaIndex) {
    const project = ALL_PROJECTS.find((p) => p.id === projectId);
    if (!project) return;
    const imagesOnly = project.media.filter((m) => m.type === "image");
    const targetSrc = project.media[activeMediaIndex]?.src;
    const imgIdx = imagesOnly.findIndex((m) => m.src === targetSrc);
    lightboxItems = imagesOnly;
    lightboxIndex = imgIdx >= 0 ? imgIdx : 0;
    updateLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function updateLightbox() {
    if (!lightboxItems.length) return;
    const item = lightboxItems[lightboxIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption;
    lightboxCaption.textContent = item.caption;
    lightboxCounter.textContent = `${lightboxIndex + 1} / ${lightboxItems.length}`;
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = "";
    document.body.style.overflow = "";
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", () => {
    lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
    updateLightbox();
  });
  lightboxNext.addEventListener("click", () => {
    lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
    updateLightbox();
  });
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") lightboxPrev.click();
    if (e.key === "ArrowRight") lightboxNext.click();
  });

  // Restore project from URL hash if present
  const hashId = window.location.hash.replace(/^#/, "");
  if (hashId && ALL_PROJECTS.some((p) => p.id === hashId)) {
    activeProjectId = hashId;
  }

  renderIndexGrid();
  renderSwitcherBar();
  renderActiveCaseStudy();
})();
