(() => {
  const PROFILE_FILENAME = "LocketGoldDNS-dinhtunz.mobileconfig";
  const PROFILE_PATH = `./${PROFILE_FILENAME}`;

  let toastTimer = null;

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add("hidden");
    }, 2800);
  }

  function detectEnvironment() {
    const ua = navigator.userAgent || "";
    const isIOS =
      /iPad|iPhone|iPod/.test(ua) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const isInApp =
      /FBAN|FBAV|Instagram|Zalo|TikTok|BytedanceWebview|musical_ly|Line\/|MicroMessenger/i.test(ua);
    const isCriOS = /CriOS|FxiOS|EdgiOS|OPiOS/i.test(ua);
    const isSafari = isIOS && /Safari/i.test(ua) && !isCriOS && !isInApp;
    return { isIOS, isInApp, isCriOS, isSafari };
  }

  function configureDownloadLinks(env) {
    const triggers = document.querySelectorAll(".js-download-trigger");
    triggers.forEach((link) => {
      link.setAttribute("href", PROFILE_PATH);
      // On iOS Safari, omitting `download` allows Safari to trigger the native Profile Installer sheet.
      // On non-iOS browsers, setting `download` preserves the exact filename.
      if (env.isIOS) {
        link.removeAttribute("download");
      } else {
        link.setAttribute("download", PROFILE_FILENAME);
      }

      link.addEventListener("click", () => {
        const notice = document.getElementById("post-download-notice");
        if (notice) {
          notice.classList.remove("hidden");
        }
        showToast(`Đang tải ${PROFILE_FILENAME}`);
      });
    });
  }

  function renderEnvironmentBanner(env) {
    const banner = document.getElementById("env-banner");
    if (!banner) return;

    if (env.isInApp) {
      banner.innerHTML = `
        <div>
          <strong>Bạn đang mở bằng trình duyệt trong ứng dụng (TikTok/Zalo/Facebook).</strong>
          Hãy nhấn nút <em>Mở bằng Safari</em> (biểu tượng ⋯ hoặc la bàn) hoặc sao chép link để cài đặt cấu hình iOS.
        </div>
        <button type="button" class="btn btn-sm btn-gold" data-copy-url="true">Sao chép link mở Safari</button>
      `;
      banner.classList.remove("hidden");
    } else if (env.isIOS && env.isCriOS) {
      banner.innerHTML = `
        <div>
          <strong>Khuyên dùng Safari trên iOS:</strong>
          Chrome/Edge trên iPhone đôi khi chỉ lưu file thay vì mở hộp thoại cài đặt cấu hình ngay.
        </div>
        <button type="button" class="btn btn-sm btn-gold" data-copy-url="true">Sao chép link sang Safari</button>
      `;
      banner.classList.remove("hidden");
    } else if (!env.isIOS) {
      banner.innerHTML = `
        <div>
          <strong>Bạn đang xem trên máy tính / thiết bị không phải iOS.</strong>
          Bạn vẫn có thể tải tệp <code>${PROFILE_FILENAME}</code> hoặc quét mã QR bên phải bằng iPhone.
        </div>
      `;
      banner.classList.remove("hidden");
    }

    const bannerCopyBtn = banner.querySelector("[data-copy-url]");
    if (bannerCopyBtn) {
      bannerCopyBtn.addEventListener("click", copyCurrentUrl);
    }
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(successMsg);
    } catch {
      showToast("Không thể tự động sao chép, vui lòng sao chép thủ công.");
    }
  }

  function copyCurrentUrl() {
    copyText(window.location.href, "Đã sao chép liên kết — hãy dán vào Safari trên iPhone!");
  }

  async function loadProfileSize() {
    const sizeEl = document.getElementById("profile-size");
    if (!sizeEl) return;

    try {
      const response = await fetch(PROFILE_PATH, { method: "HEAD", cache: "no-store" });
      if (!response.ok) return;
      const len = Number(response.headers.get("content-length"));
      if (Number.isFinite(len) && len > 0) {
        sizeEl.textContent = `${(len / 1024).toFixed(2)} KB`;
      }
    } catch {
      // Keep default display size when served offline or without Content-Length
    }
  }

  function setupTabs() {
    const buttons = document.querySelectorAll(".tab-btn");
    const installPanel = document.getElementById("tab-install");
    const removePanel = document.getElementById("tab-remove");

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.tab;
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        if (installPanel && removePanel) {
          installPanel.classList.toggle("hidden", target !== "install");
          removePanel.classList.toggle("hidden", target !== "remove");
        }
      });
    });
  }

  function renderQrCode(env) {
    const qrPanel = document.getElementById("qr-panel");
    const qrRender = document.getElementById("qr-render");
    if (!qrPanel || !qrRender) return;

    if (env.isIOS || window.__qrLoadFailed || typeof window.qrcode !== "function") {
      qrPanel.classList.add("hidden");
      return;
    }

    try {
      const qr = window.qrcode(0, "M");
      qr.addData(window.location.href);
      qr.make();
      qrRender.innerHTML = qr.createSvgTag({ scalable: true, margin: 1 });
    } catch {
      qrPanel.classList.add("hidden");
    }
  }

  function init() {
    const env = detectEnvironment();
    configureDownloadLinks(env);
    renderEnvironmentBanner(env);
    setupTabs();
    loadProfileSize();
    renderQrCode(env);

    const copyBtn = document.getElementById("copy-link-btn");
    if (copyBtn) copyBtn.addEventListener("click", copyCurrentUrl);

    const closeNotice = document.getElementById("close-post-notice");
    if (closeNotice) {
      closeNotice.addEventListener("click", () => {
        const notice = document.getElementById("post-download-notice");
        if (notice) notice.classList.add("hidden");
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
