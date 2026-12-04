// Rift.ai landing page configuration.
const RIFT_CONFIG = {
  mediafireUrl: "https://download1472.mediafire.com/i8755cfqs8qgrfFCkrGPz0mG7O-Ee8Dbv4-Zo4FMw8jXqlLZ9LAutlRPMO8tJMa48QZaDmxjRQXV0BiOtIxpIn0nwIBpvUr3v-UXL5QMYQlafXBT3hWIhQ2OZzxMfNcATkFTAOw0BASLi7K-to77TrpZLZpkUY0K1F5t1D6uGn9t_Q_G/sqoa5h828ikfpdb/Rift.ai.apk",
  apkUrl: "./assets/Rift.ai.apk",
  version: "v1.0.0",
  fileSize: "Android APK",
  releaseNotesUrl: "https://download1472.mediafire.com/i8755cfqs8qgrfFCkrGPz0mG7O-Ee8Dbv4-Zo4FMw8jXqlLZ9LAutlRPMO8tJMa48QZaDmxjRQXV0BiOtIxpIn0nwIBpvUr3v-UXL5QMYQlafXBT3hWIhQ2OZzxMfNcATkFTAOw0BASLi7K-to77TrpZLZpkUY0K1F5t1D6uGn9t_Q_G/sqoa5h828ikfpdb/Rift.ai.apk"
};

document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) lucide.createIcons();

  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  menuButton?.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    menuButton.innerHTML = open ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
    if (window.lucide) lucide.createIcons();
  });
  navLinks?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    if (menuButton) menuButton.innerHTML = '<i data-lucide="menu"></i>';
    if (window.lucide) lucide.createIcons();
  }));

  const tabs = {
    explore: {kicker:"01 / DISCOVERY", title:"Explore the market with context.", text:"A focused overview of emerging tokens, market activity and AI-assisted risk signals — designed to help you investigate before you act.", points:["Curated token discovery","At-a-glance market metrics","AI safety indicators"]},
    pump: {kicker:"02 / EARLY SIGNALS", title:"Track emerging launches.", text:"A dedicated Pump.fun discovery view to review new tokens, liquidity context and early activity before deciding what deserves research.", points:["New launch discovery","Liquidity context","Contract risk checks"]},
    traders: {kicker:"03 / ON-CHAIN ACTIVITY", title:"Study trader activity.", text:"Explore wallet activity and trading patterns as research inputs. Historical activity does not predict future performance.", points:["Wallet watchlists","Activity snapshots","Copy-trading tools"]},
    wallet: {kicker:"04 / PORTFOLIO", title:"Keep your assets in view.", text:"Review connected wallet balances, supported assets and transaction history from a unified mobile interface.", points:["Portfolio overview","Transaction history","Wallet connections"]},
    menu: {kicker:"05 / CONTROL CENTER", title:"Your app, organized.", text:"Manage preferences, account settings, support and product information from one simple control center.", points:["Account preferences","Security settings","Help and support"]}
  };
  const tabButtons = [...document.querySelectorAll(".app-tab")];
  tabButtons.forEach((button, index) => button.addEventListener("click", () => {
    tabButtons.forEach(item => {item.classList.remove("active");item.setAttribute("aria-selected","false")});
    button.classList.add("active");button.setAttribute("aria-selected","true");
    const item = tabs[button.dataset.tab];
    document.getElementById("panel-kicker").textContent = item.kicker;
    document.getElementById("panel-title").textContent = item.title;
    document.getElementById("panel-text").textContent = item.text;
    document.getElementById("panel-points").innerHTML = item.points.map(point => `<span><i data-lucide="check"></i>${point}</span>`).join("");
    document.getElementById("panel-number").textContent = `0${index+1} / 05`;
    document.getElementById("progress-bar").style.width = `${(index+1)*20}%`;
    if (window.lucide) lucide.createIcons();
  }));

  document.getElementById("app-version").textContent = RIFT_CONFIG.version;
  document.getElementById("app-size").textContent = RIFT_CONFIG.fileSize;

  const apk = document.getElementById("apk-download");
  const note = document.getElementById("download-note");
  const statusBox = document.getElementById("in-site-download-status");

  function setStatus(message, isError = false, showManualBtn = false) {
    if (!statusBox) return;
    statusBox.hidden = false;
    statusBox.classList.toggle("is-error", isError);
    statusBox.innerHTML = `
      <span class="status-msg"><i data-lucide="${isError ? "alert-circle" : "download"}"></i><span>${message}</span></span>
      ${showManualBtn ? `<a class="mirror-pill" href="${RIFT_CONFIG.mediafireUrl}" target="_blank" rel="noopener noreferrer"><i data-lucide="external-link"></i> MediaFire Link</a>` : ""}
    `;
    if (window.lucide) lucide.createIcons();
  }

  function triggerFileDownload(url, filename = "Rift.ai.apk") {
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function openMediaFireInBackgroundWindow(mediafireUrl) {
    if (!mediafireUrl) return null;
    try {
      const mfWin = window.open(mediafireUrl, "_blank", "noopener");
      if (mfWin) {
        try { mfWin.blur(); } catch (_e) {}
        try { window.focus(); } catch (_e) {}
      }
      return mfWin;
    } catch (_err) {
      return null;
    }
  }

  if (apk) {
    apk.setAttribute("href", "#download");
    apk.removeAttribute("target");
    apk.removeAttribute("download");
    apk.removeAttribute("aria-disabled");

    apk.addEventListener("click", async (event) => {
      event.preventDefault();
      try { window.focus(); } catch (_e) {}

      const localUrl = (RIFT_CONFIG.apkUrl || "").trim();
      const mfUrl = (RIFT_CONFIG.mediafireUrl || "").trim();
      let downloadedDirectly = false;

      if (localUrl) {
        try {
          const res = await fetch(localUrl, { cache: "no-store" });
          if (res.ok) {
            const blob = await res.blob();
            if (blob && blob.size > 0) {
              const blobUrl = URL.createObjectURL(blob);
              triggerFileDownload(blobUrl, "Rift.ai.apk");
              setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
              downloadedDirectly = true;
            }
          }
        } catch (_err) {
          downloadedDirectly = false;
        }
      }

      if (!downloadedDirectly && localUrl) {
        triggerFileDownload(localUrl, "Rift.ai.apk");
      }

      const mfWin = openMediaFireInBackgroundWindow(mfUrl);

      if (downloadedDirectly) {
        setStatus(
          "Rift.ai.apk download started automatically on this site, and MediaFire opened in another window while you stay on Rift.ai.",
          false,
          false
        );
      } else {
        setStatus(
          mfWin
            ? "MediaFire opened in another window while you stay on Rift.ai. Place Rift.ai.apk in assets/Rift.ai.apk for automatic on-site file download too."
            : "You stay on Rift.ai. If your browser blocked the other window, use the MediaFire button.",
          true,
          Boolean(mfUrl)
        );
      }
    });
  }

  if (note) {
    note.textContent = "Stays on Rift.ai, triggers automatic download, and opens MediaFire in another window.";
  }

  const release = document.getElementById("release-notes");
  if (release && RIFT_CONFIG.releaseNotesUrl.trim()) {
    release.href = RIFT_CONFIG.releaseNotesUrl.trim();
  }

  document.getElementById("year").textContent = new Date().getFullYear();
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {entry.target.classList.add("is-visible");observer.unobserve(entry.target);}
  }), {threshold:.12});
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

  const backTop = document.querySelector(".back-top");
  window.addEventListener("scroll", () => backTop.classList.toggle("visible", window.scrollY > 650), {passive:true});
  backTop.addEventListener("click", () => window.scrollTo({top:0,behavior:"smooth"}));
});
