// === Floating Navbar ===
document.addEventListener("DOMContentLoaded", () => {
  const target = document.getElementById("blackCard");
  const floatingNav = document.getElementById("floatingNav");

  function updateFloatingNav() {
    if (!target || !floatingNav) return;

    const rect = target.getBoundingClientRect();
    const scrollY = window.scrollY || window.pageYOffset;

    const scrollThreshold = window.innerWidth < 768 ? 440 : 30;

    const fullyOut = rect.bottom <= 0;
    const shouldShow = fullyOut && scrollY > scrollThreshold;

    floatingNav.classList.toggle("show", shouldShow);
    floatingNav.classList.toggle("hide", !shouldShow);
  }

  updateFloatingNav();
  window.addEventListener("scroll", updateFloatingNav, { passive: true });
});

document.addEventListener("DOMContentLoaded", applyTheme);

// === THEME LOGIC ===
const html = document.documentElement;

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

const headerThemeBtn = document.getElementById("headerThemeBtn");
const headerThemeIcon = document.getElementById("headerThemeIcon");

const headerThemeBtnMobile = document.getElementById("headerThemeBtnMobile");
const headerThemeIconMobile = document.getElementById("headerThemeIconMobile");

function setIcon(el, iconName) {
  if (!el) return;

  el.innerHTML = `
    <span class="iconify" data-icon="${iconName}" style="font-size: 1.5rem;"></span>
  `;
}

function applyTheme() {
  const isDark = html.classList.contains("dark");
  const icon = isDark ? "mdi:weather-sunny" : "mdi:weather-night";

  setIcon(themeIcon, icon);
  setIcon(headerThemeIcon, icon);
  setIcon(headerThemeIconMobile, icon);
}

function toggleTheme() {
  const isDark = html.classList.toggle("dark");
  localStorage.theme = isDark ? "dark" : "light";
  applyTheme();
}

if (localStorage.theme === "dark") html.classList.add("dark");
applyTheme();

themeToggle?.addEventListener("click", toggleTheme);
headerThemeBtn?.addEventListener("click", toggleTheme);
headerThemeBtnMobile?.addEventListener("click", toggleTheme);

const sectionIcons = document.querySelectorAll('.section-icon-wrapper');

sectionIcons.forEach(icon => {
  const wrapper = icon.closest('.section-block');
  if (!wrapper) return;

  icon.addEventListener('mouseenter', () => {
    wrapper.classList.add('section-active');
  });

  icon.addEventListener('mouseleave', () => {
    wrapper.classList.remove('section-active');
  });
});

const printBtn = document.getElementById("downloadCvBtn");

if (printBtn) {
  printBtn.addEventListener("click", () => {
    const headerDesktop = document.querySelector(".header-desktop");
    const headerMobile  = document.querySelector(".header-mobile");

    // Simpan class asli
    const originalDesktopClass = headerDesktop?.className;
    const originalMobileClass  = headerMobile?.className;

    // Hapus rounded khusus print
    headerDesktop?.classList.add("no-rounded");
    headerMobile?.classList.add("no-rounded");

    // Tunggu 150 ms agar browser apply perubahan
    setTimeout(() => {
      window.print();
    }, 150);

    // Kembalikan setelah print
    window.onafterprint = () => {
      if (headerDesktop) headerDesktop.className = originalDesktopClass;
      if (headerMobile)  headerMobile.className  = originalMobileClass;
    };
  });
}

document.getElementById("downloadCvBtn").addEventListener("click", () => {
  const original = document.querySelector(".cv-card");
  const cloneArea = document.getElementById("cv-print-area");

  // Bersihkan area sebelumnya
  cloneArea.innerHTML = "";

  // Kloning elemen CV
  const clone = original.cloneNode(true);
  cloneArea.appendChild(clone);

  // Tampilkan area kloning secara invisible (but visible untuk printJS)
  cloneArea.style.display = "block";

  // Jalankan printJS untuk elemen kloning
  printJS({
    printable: "cv-print-area",
    type: "html",
    targetStyles: ["*"],
    css: "main.css"
  });

  // Sembunyikan lagi
  setTimeout(() => {
    cloneArea.style.display = "none";
  }, 500);
});

