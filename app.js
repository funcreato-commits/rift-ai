// Rift.ai landing page configuration.
// Add your official APK URL and release details before publishing.
const RIFT_CONFIG = {
  apkUrl: "https://github.com/aaadd3201-byte/rift-ai-android/releases/download/untagged-3b467bb8cca16593290e/Rift-ai-android.apk",
  version: "v1.0.0",
  fileSize: "Android APK",
  releaseNotesUrl: "https://github.com/aaadd3201-byte/rift-ai-android/releases/download/untagged-3b467bb8cca16593290e/Rift-ai-android.apk"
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
  const targetApkUrl = (RIFT_CONFIG.apkUrl && RIFT_CONFIG.apkUrl.trim()) ? RIFT_CONFIG.apkUrl.trim() : "https://github.com/aaadd3201-byte/rift-ai-android/releases/download/untagged-3b467bb8cca16593290e/Rift-ai-android.apk";
  if (apk) {
    apk.setAttribute("href", targetApkUrl);
    apk.setAttribute("download", "Rift-ai-android.apk");
    apk.removeAttribute("aria-disabled");
    apk.addEventListener("click", function(e) {
      // Ensure click is never blocked by overlays or parent handlers
      e.stopPropagation();
      window.location.assign(targetApkUrl);
    });
  }
  const release = document.getElementById("release-notes");
  if (release) {
    release.setAttribute("href", (RIFT_CONFIG.releaseNotesUrl && RIFT_CONFIG.releaseNotesUrl.trim()) ? RIFT_CONFIG.releaseNotesUrl.trim() : "https://github.com/aaadd3201-byte/rift-ai-android/releases");
  }

  document.getElementById("year").textContent = new Date().getFullYear();
  const revealEls = [...document.querySelectorAll(".reveal")];
  revealEls.forEach(el => el.classList.add("is-visible"));
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {entry.target.classList.add("is-visible");observer.unobserve(entry.target);}
    }), {threshold: 0.01});
    revealEls.forEach(el => observer.observe(el));
  }

  const backTop = document.querySelector(".back-top");
  window.addEventListener("scroll", () => backTop.classList.toggle("visible", window.scrollY > 650), {passive:true});
  backTop.addEventListener("click", () => window.scrollTo({top:0,behavior:"smooth"}));
});
