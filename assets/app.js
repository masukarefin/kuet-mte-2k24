const SITE_DATA = {
  home: typeof HOME_DATA !== "undefined" ? HOME_DATA : {},
  students: typeof STUDENTS !== "undefined" ? STUDENTS : [],
  sysLog: typeof SYS_LOG_ENTRIES !== "undefined" ? SYS_LOG_ENTRIES : [],
  campusEvents: typeof CAMPUS_EVENTS !== "undefined" ? CAMPUS_EVENTS : [],
  soon: typeof SOON_DATA !== "undefined" ? SOON_DATA : {}
};

const state = {
  route: "home",
  search: "",
  photoFilter: "all",
  sortBy: "roll-asc",
  sysFilter: "all",
  terminalLogs: [
    "> INIT BUILD_SEQUENCE... [PENDING]",
    "> VERIFYING MTE-24 SMART CONTRACT... [OK]",
    "> AWAITING SECTOR UNLOCK SIGNAL..."
  ]
};

function getInitials(name) {
  const parts = name.replace(/\./g, " ").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2);
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function rollToHex(roll) {
  return "0x" + parseInt(roll, 10).toString(16).toUpperCase().padStart(6, "0");
}

function fastImg(url, suffix) {
  if (!url) return "";
  return url.replace(/(https:\/\/i\.imgur\.com\/[a-zA-Z0-9]{5,8})\.(?:jpe?g|png|webp)$/i, "$1" + (suffix || "l") + ".webp");
}

const ACCENT_MAP = {
  cyber: { box: "bg-cyber/15 border-cyber/35 text-cyber", dot: "bg-cyber" },
  violet: { box: "bg-violet/15 border-violet/35 text-violet", dot: "bg-violet" },
  emeraldPulse: { box: "bg-emeraldPulse/15 border-emeraldPulse/35 text-emeraldPulse", dot: "bg-emeraldPulse" }
};

function copyText(text, label) {
  const done = () => showToast((label || "Copied") + ": " + text);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
  } else {
    fallbackCopy(text, done);
  }
}

function fallbackCopy(text, cb) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); } catch (e) {}
  document.body.removeChild(ta);
  cb();
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  const msgEl = document.getElementById("toast-msg");
  if (!el || !msgEl) return;
  msgEl.textContent = msg;
  el.classList.remove("hidden");
  el.classList.add("flex");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.add("hidden");
    el.classList.remove("flex");
  }, 2400);
}

function renderHome() {
  const h = SITE_DATA.home;
  return `
    <section class="relative py-6 sm:py-12 animate-fadeIn">
      <div class="grid lg:grid-cols-12 gap-8 items-center">
        <div class="lg:col-span-7 space-y-6">
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyber/10 border border-cyber/30 text-cyber text-xs font-mono">
            <span class="w-2 h-2 rounded-full bg-emeraldPulse animate-pulse"></span>
            <span>CHAIN_STATUS: VERIFIED // KUET MECHATRONICS</span>
          </div>
          <h1 class="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]">
            <span class="bg-gradient-to-r from-white via-cyber to-violet bg-clip-text text-transparent">${h.title}</span>
          </h1>
          <p class="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">${h.subtitle}</p>
          <div class="flex flex-wrap gap-3 pt-2">
            <button type="button" data-nav="squad" class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyber to-emeraldPulse text-void font-semibold text-sm hover:opacity-90 transition shadow-[0_0_24px_rgba(0,245,212,0.3)]">
              <i data-lucide="users" class="w-4 h-4"></i> Meet the 30 Mates
            </button>
            <button type="button" data-nav="sys-log" class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900/90 border border-slate-700 hover:border-violet text-white font-semibold text-sm transition">
              <i data-lucide="terminal" class="w-4 h-4 text-violet"></i> CR & ACR Ledger
            </button>
            <button type="button" data-nav="campus" class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900/90 border border-slate-700 hover:border-cyber text-slate-200 font-semibold text-sm transition">
              <i data-lucide="camera" class="w-4 h-4 text-cyber"></i> Campus Events
            </button>
          </div>
        </div>

        <div class="lg:col-span-5">
          <div class="glass-card rounded-2xl p-6 border border-cyber/25 space-y-4">
            <div class="flex items-center justify-between border-b border-slate-800 pb-3">
              <span class="font-mono text-xs text-cyber">MTE24_GENESIS_LEDGER</span>
              <span class="px-2 py-0.5 rounded text-[11px] font-mono bg-emeraldPulse/15 text-emeraldPulse border border-emeraldPulse/30">SYNCED</span>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div class="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80">
                <div class="text-xs font-mono text-slate-400">BATCH NODES</div>
                <div class="text-2xl font-display font-bold text-white mt-1">30</div>
                <div class="text-[11px] font-mono text-emeraldPulse mt-0.5">2431001 – 2431030</div>
              </div>
              <div class="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80">
                <div class="text-xs font-mono text-slate-400">PORTAL PAGES</div>
                <div class="text-2xl font-display font-bold text-cyber mt-1">05</div>
                <div class="text-[11px] font-mono text-slate-400 mt-0.5">Multi-Page Live</div>
              </div>
              <div class="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80">
                <div class="text-xs font-mono text-slate-400">AVATARS VERIFIED</div>
                <div class="text-2xl font-display font-bold text-violet mt-1">26 / 30</div>
                <div class="text-[11px] font-mono text-slate-400 mt-0.5">4 Placeholders</div>
              </div>
              <div class="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80">
                <div class="text-xs font-mono text-slate-400">SECTOR SOON</div>
                <div class="text-2xl font-display font-bold text-cyber mt-1">UPGRADE</div>
                <div class="text-[11px] font-mono text-slate-400 mt-0.5">Reconstruction</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-8 space-y-6 animate-fadeIn">
      <div>
        <span class="text-xs font-mono text-cyber uppercase tracking-wider">MEMORY_BLOCKS</span>
        <h2 class="font-display text-2xl sm:text-3xl font-bold text-white mt-1">Batch Memories &amp; Gallery</h2>
      </div>
      <div class="grid md:grid-cols-2 gap-6">
        ${h.memories.map(m => `
          <article class="glass-card glass-card-hover rounded-2xl overflow-hidden transition duration-300 flex flex-col">
            <div class="relative aspect-video overflow-hidden skeleton-shimmer">
              <img src="${fastImg(m.image, 'h')}" data-full="${m.image}" fetchpriority="high" decoding="async" referrerpolicy="no-referrer" alt="${m.heading}" class="w-full h-full object-cover opacity-0 transition duration-500 hover:scale-105" onload="this.classList.remove('opacity-0')" onerror="if(this.src!==this.dataset.full){this.src=this.dataset.full;}else{this.classList.remove('opacity-0');}" />
              <div class="absolute inset-0 bg-gradient-to-t from-[#05070E] via-transparent to-transparent"></div>
              <span class="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-void/80 backdrop-blur border border-cyber/40 text-[11px] font-mono text-cyber">${m.tag}</span>
              <span class="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-void/80 backdrop-blur border border-slate-700 text-[11px] font-mono text-slate-300">${m.blockId}</span>
            </div>
            <div class="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <h3 class="font-display text-xl font-bold text-white">${m.heading}</h3>
                <p class="text-sm text-slate-300 mt-2 leading-relaxed">${m.description}</p>
              </div>
              ${m.motto ? `<div class="p-3.5 rounded-xl bg-cyber/5 border border-cyber/25 text-xs font-mono text-cyber/95 italic">"${m.motto}"</div>` : ""}
            </div>
          </article>
        `).join("")}
      </div>
    </section>

    <section class="py-8 space-y-6 animate-fadeIn">
      <div>
        <span class="text-xs font-mono text-violet uppercase tracking-wider">CORE_PROTOCOLS</span>
        <h2 class="font-display text-2xl sm:text-3xl font-bold text-white mt-1">What Defines Us</h2>
      </div>
      <div class="grid md:grid-cols-3 gap-6">
        ${h.pillars.map(p => {
          const ac = ACCENT_MAP[p.accent] || ACCENT_MAP.cyber;
          return `
          <div class="glass-card glass-card-hover rounded-2xl p-6 transition duration-300 space-y-4">
            <div class="w-11 h-11 rounded-xl border flex items-center justify-center ${ac.box}">
              <i data-lucide="${p.icon}" class="w-5 h-5"></i>
            </div>
            <h3 class="font-display text-xl font-bold text-white">${p.title}</h3>
            <ul class="space-y-2.5 text-sm text-slate-300">
              ${p.points.map(pt => `
                <li class="flex items-start gap-2.5">
                  <span class="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${ac.dot}"></span>
                  <span>${pt}</span>
                </li>
              `).join("")}
            </ul>
          </div>
        `;
        }).join("")}
      </div>
    </section>

    ${h.termStatus ? `
    <section class="py-6 animate-fadeIn">
      <div class="glass-card rounded-2xl p-6 sm:p-8 border border-cyber/25 space-y-5">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2 text-xs font-mono text-cyber uppercase tracking-wider">
              <span class="w-2 h-2 rounded-full bg-emeraldPulse animate-pulse"></span>
              <span>ACADEMIC_TERM_STATUS</span>
            </div>
            <h2 class="font-display text-2xl sm:text-3xl font-bold text-white mt-1">${h.termStatus.currentTerm}</h2>
            <p class="text-sm text-slate-300 mt-1">${h.termStatus.focus}</p>
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <span class="px-3 py-1.5 rounded-xl bg-emeraldPulse/15 border border-emeraldPulse/35 text-emeraldPulse text-xs font-mono font-semibold">${h.termStatus.statusLabel}</span>
            <span class="px-3 py-1.5 rounded-xl bg-slate-950/80 border border-slate-800 text-cyber text-xs font-mono">${h.termStatus.termCode}</span>
          </div>
        </div>
        ${h.termStatus.courses && h.termStatus.courses.length ? `
        <div class="flex flex-wrap gap-2">
          ${h.termStatus.courses.map(c => `
            <span class="px-3 py-1.5 rounded-xl bg-slate-950/75 border border-slate-800/90 text-xs text-slate-200 font-medium">${c}</span>
          `).join("")}
        </div>
        ` : ""}
        <div class="space-y-2">
          <div class="flex justify-between text-xs font-mono text-slate-400">
            <span>B.Sc. in Mechatronics Engineering Journey</span>
            <span class="text-cyber font-semibold">${h.termStatus.progressPct}% Complete</span>
          </div>
          <div class="h-2.5 w-full rounded-full bg-slate-950 border border-slate-800 overflow-hidden p-0.5">
            <div class="h-full rounded-full bg-gradient-to-r from-cyber via-violet to-emeraldPulse transition-all duration-700" style="width: ${h.termStatus.progressPct}%"></div>
          </div>
        </div>
      </div>
    </section>
    ` : ""}

    ${(() => {
      const pinned = SITE_DATA.campusEvents.filter(ev => ev.pinned);
      const regular = SITE_DATA.campusEvents.filter(ev => !ev.pinned).reverse();
      const preview = [...pinned, ...regular].slice(0, 3);
      if (!preview.length) return "";
      const cols = preview.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2";
      return `
      <section class="py-8 space-y-6 animate-fadeIn">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span class="text-xs font-mono text-cyber uppercase tracking-wider">CAMPUS_FEED</span>
            <h2 class="font-display text-2xl sm:text-3xl font-bold text-white mt-1">Latest Campus Moments</h2>
          </div>
          <button type="button" data-nav="campus" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900/90 border border-slate-700 hover:border-cyber text-xs font-mono text-cyber transition self-start sm:self-auto">
            <span>View all moments</span>
            <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </button>
        </div>
        <div class="grid ${cols} gap-6">
          ${preview.map(ev => `
            <article class="glass-card glass-card-hover rounded-2xl overflow-hidden transition duration-300 flex flex-col ${ev.pinned ? "border-cyber/40" : ""}">
              <div class="relative aspect-video overflow-hidden skeleton-shimmer">
                <img src="${fastImg(ev.image, 'h')}" data-full="${ev.image}" loading="lazy" decoding="async" referrerpolicy="no-referrer" alt="${ev.title}" class="w-full h-full object-cover opacity-0 transition duration-500 hover:scale-105" onload="this.classList.remove('opacity-0')" onerror="if(this.src!==this.dataset.full){this.src=this.dataset.full;}else{this.classList.remove('opacity-0');}" />
                <div class="absolute inset-0 bg-gradient-to-t from-[#05070E] via-transparent to-transparent"></div>
                ${ev.pinned ? `<span class="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-void/85 backdrop-blur border border-cyber/45 text-[11px] font-mono text-cyber"><i data-lucide="pin" class="w-3 h-3"></i> PINNED</span>` : ""}
              </div>
              <div class="p-5 space-y-1.5">
                <h3 class="font-display text-lg font-bold text-white">${ev.title}</h3>
                <p class="text-sm text-slate-300 leading-relaxed line-clamp-2">${ev.description}</p>
              </div>
            </article>
          `).join("")}
        </div>
      </section>
      `;
    })()}


  `;
}

function getFilteredStudents() {
  const q = state.search.trim().toLowerCase();
  let list = SITE_DATA.students.filter(s => {
    const matchQuery = !q || s.name.toLowerCase().includes(q) || s.roll.includes(q);
    const matchFilter =
      state.photoFilter === "all" ||
      (state.photoFilter === "present" && s.photoPresent) ||
      (state.photoFilter === "placeholder" && !s.photoPresent);
    return matchQuery && matchFilter;
  });
  if (state.sortBy === "roll-desc") {
    list = [...list].sort((a, b) => b.roll.localeCompare(a.roll));
  } else if (state.sortBy === "name-asc") {
    list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  } else {
    list = [...list].sort((a, b) => a.roll.localeCompare(b.roll));
  }
  return list;
}

function renderSquad() {
  const filtered = getFilteredStudents();
  const filterBtn = (id, label, count) => {
    const active = state.photoFilter === id;
    return `<button type="button" data-photo-filter="${id}" class="px-3.5 py-1.5 rounded-xl text-xs font-mono transition border ${
      active
        ? "bg-cyber/20 text-cyber border-cyber/50 shadow-[0_0_12px_rgba(0,245,212,0.2)]"
        : "bg-slate-900/70 text-slate-400 border-slate-800 hover:text-white"
    }">${label} <span class="opacity-75">(${count})</span></button>`;
  };

  return `
    <section class="space-y-6 animate-fadeIn">
      <div class="glass-card rounded-2xl p-6 sm:p-8 border border-violet/30 relative overflow-hidden">
        <div class="absolute right-6 top-1/2 -translate-y-1/2 font-mono text-5xl sm:text-7xl font-bold text-white/[0.03] select-none pointer-events-none">MTE'2K24</div>
        <div class="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span class="text-xs font-mono text-cyber uppercase tracking-widest">NODE_DIRECTORY // 30 MEMBERS</span>
            <h1 class="font-display text-3xl sm:text-4xl font-bold text-white mt-1">MATES OF MTE'2K24</h1>
            <p class="text-sm text-slate-400 mt-1.5">Square batchmate portraits, verified Imgur photos, Facebook profiles, and KUET student emails.</p>
          </div>
          <div class="font-mono text-xs text-slate-400 bg-slate-950/70 px-3.5 py-2 rounded-xl border border-slate-800">
            SHOWING: <span class="text-cyber font-bold">${filtered.length}</span> / 30 NODES
          </div>
        </div>
      </div>

      <div class="glass-card rounded-2xl p-4 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        <div class="relative flex-1">
          <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"></i>
          <input id="squad-search" type="text" value="${state.search.replace(/"/g, "&quot;")}" placeholder="Search by name or roll (e.g. Arefin, 2431001)..." class="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 focus:border-cyber focus:outline-none text-sm text-white placeholder-slate-500 font-mono" />
        </div>
        <div class="flex flex-wrap items-center gap-2">
          ${filterBtn("all", "All", 30)}
          ${filterBtn("present", "Photo Present", 26)}
          ${filterBtn("placeholder", "Placeholder", 4)}
        </div>
        <select id="squad-sort" class="px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs font-mono text-slate-200 focus:border-cyber focus:outline-none">
          <option value="roll-asc" ${state.sortBy === "roll-asc" ? "selected" : ""}>Sort: Roll Ascending</option>
          <option value="roll-desc" ${state.sortBy === "roll-desc" ? "selected" : ""}>Sort: Roll Descending</option>
          <option value="name-asc" ${state.sortBy === "name-asc" ? "selected" : ""}>Sort: Name A–Z</option>
        </select>
      </div>

      ${filtered.length === 0 ? `
        <div class="glass-card rounded-2xl p-12 text-center space-y-3">
          <i data-lucide="search-x" class="w-10 h-10 text-slate-500 mx-auto"></i>
          <h3 class="font-display text-lg font-bold text-white">No Matching Student Nodes</h3>
          <p class="text-sm text-slate-400">Try clearing your search or switching the filter pill above.</p>
        </div>
      ` : `
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          ${filtered.map(s => {
            const initials = getInitials(s.name);
            const hex = rollToHex(s.roll);
            return `
              <div class="glass-card glass-card-hover rounded-2xl overflow-hidden transition duration-300 flex flex-col justify-between">
                <div class="relative w-full aspect-square bg-slate-950 overflow-hidden cursor-pointer group" data-inspect-roll="${s.roll}">
                  ${s.photo
                    ? `<img src="${fastImg(s.photo, 'l')}" data-full="${s.photo}" loading="lazy" decoding="async" fetchpriority="low" referrerpolicy="no-referrer" alt="${s.name}" class="w-full h-full object-cover object-top opacity-0 transition duration-500 group-hover:scale-105" onload="this.classList.remove('opacity-0')" onerror="if(this.dataset.tried!=='1'){this.dataset.tried='1';this.src=this.dataset.full;}else{this.style.display='none';this.nextElementSibling.style.display='flex';}" />
                       <div class="hidden w-full h-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-[#0A1022] to-slate-950 text-cyber">
                         <span class="font-display text-5xl font-bold tracking-wider">${initials}</span>
                         <span class="text-[11px] font-mono text-slate-400 mt-2">IMAGE_FALLBACK // ${s.roll}</span>
                       </div>`
                    : `<div class="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-[#0E1326] to-slate-950 border-b border-dashed border-amber-400/30">
                         <div class="w-28 h-28 rounded-3xl bg-amber-500/10 border border-amber-400/40 flex items-center justify-center font-display text-5xl font-bold text-amber-300 shadow-[0_0_24px_rgba(245,158,11,0.12)]">
                           ${initials}
                         </div>
                         <span class="text-[11px] font-mono text-amber-300/80 mt-3 tracking-widest">PHOTO PLACEHOLDER</span>
                       </div>`
                  }
                  <div class="absolute inset-0 bg-gradient-to-t from-[#05070E] via-[#05070E]/10 to-transparent pointer-events-none"></div>
                  <span class="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-void/80 backdrop-blur border border-cyber/40 text-xs font-mono text-cyber font-semibold">${s.roll}</span>
                  <span class="absolute top-3 right-3 px-2 py-1 rounded-lg bg-void/80 backdrop-blur border border-slate-700/80 text-[10px] font-mono text-slate-300">${hex}</span>
                </div>

                <div class="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <h3 class="font-display font-bold text-white text-lg leading-snug" title="${s.name}">${s.name}</h3>
                    <div class="flex items-center gap-2 mt-2">
                      <span class="text-[10px] font-mono px-2.5 py-0.5 rounded-full border ${
                        s.photoPresent
                          ? "bg-emeraldPulse/10 text-emeraldPulse border-emeraldPulse/30"
                          : "bg-amber-500/10 text-amber-300 border-amber-500/30"
                      }">${s.photoPresent ? "PHOTO VERIFIED" : "PHOTO PLACEHOLDER"}</span>
                    </div>
                  </div>

                  <div class="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                    <div class="flex items-center gap-1.5">
                      <a href="${s.fb}" target="_blank" rel="noopener noreferrer" title="Facebook" class="p-2 rounded-lg bg-slate-900/80 hover:bg-cyber/15 text-slate-300 hover:text-cyber transition"><i data-lucide="facebook" class="w-4 h-4"></i></a>
                      <button type="button" data-unlinked="GitHub" title="GitHub (Pending)" class="p-2 rounded-lg bg-slate-900/50 text-slate-500 hover:text-slate-300 transition"><i data-lucide="github" class="w-4 h-4"></i></button>
                      <button type="button" data-unlinked="LinkedIn" title="LinkedIn (Pending)" class="p-2 rounded-lg bg-slate-900/50 text-slate-500 hover:text-slate-300 transition"><i data-lucide="linkedin" class="w-4 h-4"></i></button>
                      <a href="mailto:${s.email}" title="Email ${s.email}" class="p-2 rounded-lg bg-slate-900/80 hover:bg-cyber/15 text-slate-300 hover:text-cyber transition"><i data-lucide="mail" class="w-4 h-4"></i></a>
                    </div>
                    <button type="button" data-inspect-roll="${s.roll}" class="text-xs font-mono text-slate-300 hover:text-cyber flex items-center gap-1 transition">
                      Inspect <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
                    </button>
                  </div>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `}
    </section>
  `;
}

function renderSysLog() {
  const rows = SITE_DATA.sysLog.filter(r => {
    if (state.sysFilter === "active") return r.end === "ACTIVE";
    if (state.sysFilter === "archived") return r.end !== "ACTIVE";
    return true;
  });
  const tabBtn = (id, label) => `<button type="button" data-sys-filter="${id}" class="px-3.5 py-1.5 rounded-xl text-xs font-mono border transition ${
    state.sysFilter === id ? "bg-violet/20 text-violet border-violet/50" : "bg-slate-900/70 text-slate-400 border-slate-800 hover:text-white"
  }">${label}</button>`;

  return `
    <section class="space-y-6 animate-fadeIn">
      <div class="glass-card rounded-2xl p-6 sm:p-8 border border-cyber/30">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-cyber/10 border border-cyber/30 text-cyber text-xs font-mono mb-2">
              <i data-lucide="shield-check" class="w-3.5 h-3.5"></i> SYS.ROSTER.OVERRIDE
            </div>
            <h1 class="font-display text-3xl sm:text-4xl font-bold text-white">KUET MTE 2K24 // CR-ACR</h1>
            <p class="text-sm text-slate-400 mt-1">Batch governance ledger tracking Class Representatives (CR) &amp; Assistant CRs (ACR).</p>
          </div>
          <div class="flex items-center gap-2">
            ${tabBtn("all", `All Epochs (${SITE_DATA.sysLog.length})`)}
            ${tabBtn("active", `Active (${SITE_DATA.sysLog.filter(r => r.end === "ACTIVE").length})`)}
            ${tabBtn("archived", `Archived (${SITE_DATA.sysLog.filter(r => r.end !== "ACTIVE").length})`)}
          </div>
        </div>
      </div>

      <div class="glass-card rounded-2xl overflow-hidden border border-slate-800">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="border-b border-slate-800 bg-slate-950/70 text-xs font-mono text-slate-400 uppercase">
                <th class="py-4 px-5">NAME</th>
                <th class="py-4 px-5">ROLL</th>
                <th class="py-4 px-5">ROLE</th>
                <th class="py-4 px-5">START DATE</th>
                <th class="py-4 px-5">END DATE</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-800/70 text-sm">
              ${rows.map(r => {
                const isActive = r.end === "ACTIVE";
                return `
                  <tr class="hover:bg-slate-900/60 transition cursor-pointer" data-inspect-roll="${r.roll}">
                    <td class="py-4 px-5 font-display font-semibold text-white">${r.name}</td>
                    <td class="py-4 px-5 font-mono text-cyber">${r.roll}</td>
                    <td class="py-4 px-5">
                      <span class="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold border ${
                        r.role === "CR" ? "bg-cyber/15 text-cyber border-cyber/35" : "bg-violet/15 text-violet border-violet/35"
                      }">${r.role}</span>
                    </td>
                    <td class="py-4 px-5 font-mono text-slate-300">${r.start}</td>
                    <td class="py-4 px-5 font-mono">
                      ${isActive
                        ? `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emeraldPulse/15 text-emeraldPulse border border-emeraldPulse/35 text-xs"><span class="w-1.5 h-1.5 rounded-full bg-emeraldPulse animate-pulse"></span>ACTIVE</span>`
                        : `<span class="text-slate-400">${r.end}</span>`
                      }
                    </td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `;
}

function renderCampus() {
  const pinnedEvents = SITE_DATA.campusEvents.filter(ev => ev.pinned);
  const regularEvents = SITE_DATA.campusEvents.filter(ev => !ev.pinned).reverse();
  const orderedEvents = [...pinnedEvents, ...regularEvents];

  return `
    <section class="space-y-6 animate-fadeIn">
      <div class="glass-card rounded-2xl p-6 sm:p-8 border border-cyber/30 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span class="text-xs font-mono text-cyber uppercase tracking-widest">CAMPUS_GALLERY</span>
          <h1 class="font-display text-3xl sm:text-4xl font-bold text-white mt-1">Campus Events &amp; Moments</h1>
          <p class="text-sm text-slate-400 mt-1.5">Snapshots and stories from around KUET with MTE 2k24.</p>
        </div>
        <div class="flex items-center gap-2 text-xs font-mono text-slate-400 bg-slate-950/70 border border-slate-800 px-3.5 py-2 rounded-xl self-start sm:self-auto">
          <span class="w-2 h-2 rounded-full bg-emeraldPulse"></span>
          <span>Latest First${pinnedEvents.length ? ` • ${pinnedEvents.length} Pinned` : ""}</span>
        </div>
      </div>

      <div class="grid md:grid-cols-2 gap-6">
        ${orderedEvents.map(ev => `
          <article class="glass-card glass-card-hover rounded-2xl overflow-hidden transition duration-300 flex flex-col ${ev.pinned ? "border-cyber/40 shadow-[0_0_24px_rgba(0,245,212,0.12)]" : ""}">
            <div class="relative aspect-video overflow-hidden skeleton-shimmer">
              <img src="${fastImg(ev.image, 'h')}" data-full="${ev.image}" loading="lazy" decoding="async" referrerpolicy="no-referrer" alt="${ev.title}" class="w-full h-full object-cover opacity-0 transition duration-500 hover:scale-105" onload="this.classList.remove('opacity-0')" onerror="if(this.src!==this.dataset.full){this.src=this.dataset.full;}else{this.classList.remove('opacity-0');}" />
              <div class="absolute inset-0 bg-gradient-to-t from-[#05070E] via-transparent to-transparent"></div>
              ${ev.pinned ? `<span class="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-void/85 backdrop-blur border border-cyber/45 text-[11px] font-mono text-cyber"><i data-lucide="pin" class="w-3 h-3"></i> PINNED</span>` : ""}
            </div>
            <div class="p-6 space-y-2">
              <h2 class="font-display text-xl font-bold text-white">${ev.title}</h2>
              <p class="text-sm text-slate-300 leading-relaxed">${ev.description}</p>
            </div>
          </article>
        `).join("")}
      </div>
    </section>
  `;
}

function renderSoon() {
  const s = SITE_DATA.soon;
  return `
    <section class="max-w-3xl mx-auto py-8 animate-fadeIn">
      <div class="glass-card rounded-3xl overflow-hidden border border-cyber/35 shadow-[0_0_50px_rgba(0,245,212,0.14)] relative">
        <div class="h-1.5 w-full bg-gradient-to-r from-cyber via-violet to-emeraldPulse"></div>
        <div class="p-8 sm:p-12 space-y-7 text-center">
          <div class="relative w-20 h-20 mx-auto flex items-center justify-center">
            <div class="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyber/25 to-violet/25 blur-md animate-pulse-glow"></div>
            <div class="relative w-20 h-20 rounded-2xl bg-slate-950/90 border border-cyber/45 flex items-center justify-center text-cyber shadow-[0_0_24px_rgba(0,245,212,0.2)]">
              <i data-lucide="cpu" class="w-9 h-9"></i>
            </div>
          </div>

          <div class="space-y-2.5">
            <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet/15 border border-violet/40 text-violet text-[11px] font-mono tracking-widest uppercase">
              <span class="w-1.5 h-1.5 rounded-full bg-cyber animate-pulse"></span>
              ${s.subheading}
            </span>
            <h1 class="font-display text-3xl sm:text-5xl font-bold tracking-tight bg-gradient-to-r from-white via-cyber to-violet bg-clip-text text-transparent">
              ${s.heading}
            </h1>
          </div>

          <p class="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">${s.body}</p>

          <div class="max-w-md mx-auto space-y-2">
            <div class="h-2.5 w-full rounded-full bg-slate-950 border border-cyber/30 overflow-hidden p-0.5">
              <div class="h-full bg-gradient-to-r from-cyber via-violet to-emeraldPulse rounded-full progress-sweep"></div>
            </div>
            <div class="flex justify-between text-[11px] font-mono text-slate-400">
              <span>SECTOR_04 // NODE UPGRADE</span>
              <span class="text-cyber">SYNCING...</span>
            </div>
          </div>

          <div class="text-left bg-[#04060C]/90 border border-slate-800 rounded-2xl p-4 sm:p-5 font-mono text-xs sm:text-sm space-y-1.5 max-w-xl mx-auto shadow-inner">
            ${state.terminalLogs.map(line => `<div class="text-cyber/90">${line}</div>`).join("")}
          </div>

          <div>
            <button id="ping-sector-btn" type="button" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyber/20 to-violet/20 hover:from-cyber/30 hover:to-violet/30 border border-cyber/45 text-cyber font-mono text-xs font-semibold transition shadow-[0_0_16px_rgba(0,245,212,0.15)]">
              <i data-lucide="activity" class="w-4 h-4"></i> PING SECTOR DIAGNOSTICS
            </button>
          </div>
        </div>
        <div class="h-1.5 w-full bg-gradient-to-r from-emeraldPulse via-violet to-cyber"></div>
      </div>
    </section>
  `;
}

function openStudentModal(roll) {
  const student = SITE_DATA.students.find(s => s.roll === roll);
  if (!student) return;
  const modal = document.getElementById("student-modal");
  const body = document.getElementById("student-modal-body");
  const hex = rollToHex(student.roll);
  const initials = getInitials(student.name);

  body.innerHTML = `
    <div class="flex items-center gap-4 mb-5">
      <div class="w-20 h-20 rounded-2xl overflow-hidden bg-gradient-to-br from-cyber/25 to-violet/30 border border-cyber/40 flex items-center justify-center font-display font-bold text-xl text-cyber shrink-0">
        ${student.photo
          ? `<img src="${fastImg(student.photo, 'm')}" data-full="${student.photo}" referrerpolicy="no-referrer" alt="${student.name}" class="w-full h-full object-cover object-top" onerror="if(this.dataset.tried!=='1'){this.dataset.tried='1';this.src=this.dataset.full;}else{this.style.display='none';this.nextElementSibling.style.display='flex';}" /><span class="hidden w-full h-full items-center justify-center">${initials}</span>`
          : `<span>${initials}</span>`
        }
      </div>
      <div>
        <span class="text-xs font-mono text-cyber">${student.roll} // ${hex}</span>
        <h3 class="font-display text-xl font-bold text-white">${student.name}</h3>
        <span class="inline-block mt-1 text-[11px] font-mono px-2 py-0.5 rounded-full ${
          student.photoPresent ? "bg-emeraldPulse/15 text-emeraldPulse border border-emeraldPulse/30" : "bg-amber-500/15 text-amber-300 border border-amber-500/30"
        }">${student.photoPresent ? "Photo Verified" : "Portrait Pending"}</span>
      </div>
    </div>

    <div class="space-y-2.5 text-xs font-mono bg-slate-950/75 p-4 rounded-xl border border-slate-800 mb-4">
      <div class="flex justify-between"><span class="text-slate-400">Batch:</span><span class="text-white">KUET MTE 2k24</span></div>
      <div class="flex justify-between"><span class="text-slate-400">Roll ID:</span><span class="text-cyber">${student.roll}</span></div>
      <div class="flex justify-between"><span class="text-slate-400">Node Hash:</span><span class="text-violet">${hex}</span></div>
      <div class="flex justify-between gap-2"><span class="text-slate-400">Email:</span><span class="text-slate-200 truncate">${student.email}</span></div>
    </div>

    <div class="grid grid-cols-2 gap-2 mb-3">
      <a href="${student.fb}" target="_blank" rel="noopener noreferrer" class="py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-center text-white text-xs font-mono font-semibold transition">Open Facebook</a>
      <a href="mailto:${student.email}" class="py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-center text-white text-xs font-mono font-semibold transition">Send Email</a>
    </div>

    <div class="flex gap-2">
      <button type="button" id="copy-roll-btn" class="flex-1 py-2.5 rounded-xl bg-cyber/15 hover:bg-cyber/25 border border-cyber/40 text-cyber text-xs font-mono font-semibold transition">Copy Roll</button>
      <button type="button" id="copy-email-btn" class="flex-1 py-2.5 rounded-xl bg-violet/15 hover:bg-violet/25 border border-violet/40 text-violet text-xs font-mono font-semibold transition">Copy Email</button>
    </div>
  `;

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.getElementById("copy-roll-btn").addEventListener("click", () => copyText(student.roll, "Roll Copied"));
  document.getElementById("copy-email-btn").addEventListener("click", () => copyText(student.email, "Email Copied"));
}

function initMesh() {
  const canvas = document.getElementById("bg-mesh");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let w = 0, h = 0;
  const nodes = Array.from({ length: 22 }, () => ({
    x: Math.random(), y: Math.random(),
    vx: (Math.random() - 0.5) * 0.0003,
    vy: (Math.random() - 0.5) * 0.0003
  }));
  function resize() { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; }
  window.addEventListener("resize", resize);
  resize();
  function tick() {
    if (!document.hidden) {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x = (a.x + a.vx + 1) % 1;
        a.y = (a.y + a.vy + 1) % 1;
        const ax = a.x * w, ay = a.y * h;
        ctx.fillStyle = "rgba(0, 245, 212, 0.45)";
        ctx.beginPath(); ctx.arc(ax, ay, 1.5, 0, Math.PI * 2); ctx.fill();
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const bx = b.x * w, by = b.y * h;
          const d = Math.hypot(ax - bx, ay - by);
          if (d < 145) {
            ctx.strokeStyle = `rgba(123, 97, 255, ${(1 - d / 145) * 0.2})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
          }
        }
      }
    }
    requestAnimationFrame(tick);
  }
  tick();
}

function bindCommonModals() {
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener("click", () => mobileMenu.classList.toggle("hidden"));
  }
  const studentModal = document.getElementById("student-modal");
  const closeStudent = document.getElementById("close-student-modal");
  if (closeStudent && studentModal) {
    closeStudent.addEventListener("click", () => {
      studentModal.classList.add("hidden");
      studentModal.classList.remove("flex");
    });
    studentModal.addEventListener("click", e => {
      if (e.target === studentModal) {
        studentModal.classList.add("hidden");
        studentModal.classList.remove("flex");
      }
    });
  }
  const chainModal = document.getElementById("chain-modal");
  const openChain = document.getElementById("open-chain-modal");
  const closeChain = document.getElementById("close-chain-modal");
  if (openChain && chainModal) {
    openChain.addEventListener("click", () => {
      chainModal.classList.remove("hidden");
      chainModal.classList.add("flex");
    });
  }
  if (closeChain && chainModal) {
    closeChain.addEventListener("click", () => {
      chainModal.classList.add("hidden");
      chainModal.classList.remove("flex");
    });
    chainModal.addEventListener("click", e => {
      if (e.target === chainModal) {
        chainModal.classList.add("hidden");
        chainModal.classList.remove("flex");
      }
    });
  }
}

function bindDynamicEvents(isMultiPage) {
  const searchEl = document.getElementById("squad-search");
  if (searchEl) {
    searchEl.addEventListener("input", e => {
      const pos = e.target.selectionStart;
      state.search = e.target.value;
      renderCurrentView(isMultiPage);
      const newEl = document.getElementById("squad-search");
      if (newEl) { newEl.focus(); newEl.setSelectionRange(pos, pos); }
    });
  }
  const sortEl = document.getElementById("squad-sort");
  if (sortEl) {
    sortEl.addEventListener("change", e => {
      state.sortBy = e.target.value;
      renderCurrentView(isMultiPage);
    });
  }
  document.querySelectorAll("[data-photo-filter]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.photoFilter = btn.getAttribute("data-photo-filter");
      renderCurrentView(isMultiPage);
    });
  });
  document.querySelectorAll("[data-sys-filter]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.sysFilter = btn.getAttribute("data-sys-filter");
      renderCurrentView(isMultiPage);
    });
  });
  document.querySelectorAll("[data-inspect-roll]").forEach(el => {
    el.addEventListener("click", () => openStudentModal(el.getAttribute("data-inspect-roll")));
  });
  document.querySelectorAll("[data-unlinked]").forEach(el => {
    el.addEventListener("click", () => {
      const val = el.getAttribute("data-unlinked");
      showToast(val.includes("(") ? val : val + " profile not linked yet on original site");
    });
  });
  const pingBtn = document.getElementById("ping-sector-btn");
  if (pingBtn) {
    pingBtn.addEventListener("click", () => {
      const stamps = [
        `> [${new Date().toLocaleTimeString()}] PING 0xSOON -> RECONSTRUCTION_IN_PROGRESS`,
        `> [${new Date().toLocaleTimeString()}] CORE FRONTEND DISCONNECTED // STANDBY`,
        `> [${new Date().toLocaleTimeString()}] MTE-24 MAINNET HEALTHY (30 NODES ACTIVE)`
      ];
      state.terminalLogs = [...state.terminalLogs.slice(-4), stamps[state.terminalLogs.length % stamps.length]];
      renderCurrentView(isMultiPage);
    });
  }
  const ROUTE_URLS = {
    home: "index.html",
    squad: "squad.html",
    "sys-log": "sys-log.html",
    campus: "campus.html",
    soon: "soon.html"
  };
  document.querySelectorAll("[data-nav]").forEach(el => {
    el.addEventListener("click", () => {
      const target = el.getAttribute("data-nav");
      if (!isMultiPage) {
        navigateTo(target);
      } else if (ROUTE_URLS[target]) {
        window.location.href = ROUTE_URLS[target];
      }
    });
  });
}

function renderCurrentView() {
  const page = document.body.getAttribute("data-page") || "home";
  const container = document.getElementById("app-view");
  if (!container) return;
  if (page === "squad") container.innerHTML = renderSquad();
  else if (page === "sys-log") container.innerHTML = renderSysLog();
  else if (page === "campus") container.innerHTML = renderCampus();
  else if (page === "soon") container.innerHTML = renderSoon();
  else container.innerHTML = renderHome();
  bindDynamicEvents(true);
  if (window.lucide) window.lucide.createIcons();
}

window.addEventListener("load", () => { if (window.lucide) window.lucide.createIcons(); });
window.addEventListener("DOMContentLoaded", () => {
  initMesh();
  bindCommonModals();
  renderCurrentView();
});
