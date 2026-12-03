// Rift.ai landing page configuration.
const RIFT_CONFIG = {
  apkUrl: "https://www.mediafire.com/file/piqc6gd0ephd2ca/Rift.ai.apk/file?dkey=kdn2cpx3d1y&r=313",
  mediafireUrl: "https://www.mediafire.com/file/piqc6gd0ephd2ca/Rift.ai.apk/file?dkey=kdn2cpx3d1y&r=313",
  version: "v1.0.0",
  fileSize: "Android APK",
  releaseNotesUrl: "https://github.com/aaadd3201-byte/rift-ai-android/releases",
  autoCloseDelayMs: 4500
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

  function setStatus(message, isError = false, showManualOpen = false) {
    if (!statusBox) return;
    statusBox.hidden = false;
    statusBox.classList.toggle("is-error", isError);
    statusBox.innerHTML = `
      <span class="status-msg"><i data-lucide="${isError ? "alert-circle" : "download"}"></i><span>${message}</span></span>
      ${showManualOpen ? `<a class="mirror-pill" href="${RIFT_CONFIG.apkUrl}" target="_blank" rel="noopener noreferrer"><i data-lucide="external-link"></i> Open MediaFire Window</a>` : ""}
    `;
    if (window.lucide) lucide.createIcons();
  }

  function schedulePopupClose(popupWin) {
    if (!popupWin) return;
    setTimeout(() => {
      try {
        if (popupWin && !popupWin.closed) {
          popupWin.close();
        }
      } catch (_e) {}
    }, RIFT_CONFIG.autoCloseDelayMs);
  }

  if (apk) {
    const url = (RIFT_CONFIG.apkUrl || RIFT_CONFIG.mediafireUrl || "").trim();
    apk.href = url;
    apk.setAttribute("target", "_blank");
    apk.setAttribute("rel", "noopener");
    apk.removeAttribute("download");
    apk.removeAttribute("aria-disabled");

    apk.addEventListener("click", (event) => {
      const targetUrl = (RIFT_CONFIG.apkUrl || RIFT_CONFIG.mediafireUrl || "").trim();
      if (!targetUrl) return;

      event.preventDefault();
      window.focus();

      let popupWin = null;
      try {
        popupWin = window.open(targetUrl, "_blank", "noopener");
      } catch (_err) {
        popupWin = null;
      }

      if (popupWin) {
        try { popupWin.blur(); } catch (_e) {}
        window.focus();
        setStatus("Opened MediaFire in another window/tab while keeping you on Rift.ai. It will automatically attempt to close once download starts.", false, false);
        schedulePopupClose(popupWin);

        const onVisOrBlur = () => {
          setTimeout(() => {
            try {
              if (popupWin && !popupWin.closed) {
                popupWin.close();
                setStatus("Download started and the MediaFire window was closed automatically.", false, false);
              }
            } catch (_e) {}
          }, 1200);
          window.removeEventListener("blur", onVisOrBlur);
          document.removeEventListener("visibilitychange", onVisOrBlur);
        };
        window.addEventListener("blur", onVisOrBlur, { once: true });
        document.addEventListener("visibilitychange", onVisOrBlur, { once: true });
      } else {
        const tempLink = document.createElement("a");
        tempLink.href = targetUrl;
        tempLink.target = "_blank";
        tempLink.rel = "noopener noreferrer";
        document.body.appendChild(tempLink);
        tempLink.click();
        tempLink.remove();
        window.focus();
        setStatus("Your browser blocked scripted window closing or popups. Use the button if MediaFire didn't open.", true, true);
      }
    });
  }

  if (note) {
    note.textContent = "Opens MediaFire in another window, keeps you on Rift.ai, and auto-closes the MediaFire window after download starts.";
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
