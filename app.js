(() => {
  const PROFILE_FILENAME = "LocketGoldDNS-dinhtunz.mobileconfig";
  const PROFILE_PATH = `./${PROFILE_FILENAME}`;

  // Exact verbatim fallback used only when opened directly via file:// where fetch() is blocked
  const FALLBACK_XML = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>PayloadContent</key>
    <array>
        <dict>
            <key>DNSSettings</key>
            <dict>
                <key>DNSProtocol</key>
                <string>HTTPS</string>
                <key>ServerURL</key>
                <string>https://dns.nextdns.io/94a485</string>
                <key>SupplementalMatchDomains</key>
                <array>
                    <string>api.revenuecat.com</string>
                    <string>app.revenuecat.com</string>
                    <string>in.appcenter.ms</string>
                    <string>app-measurement.com</string>
                    <string>firebaselogging-pa.googleapis.com</string>
                    <string>mixpanel.com</string>
                    <string>api.mixpanel.com</string>
                    <string>ingest.sentry.io</string>
                    <string>firebaseremoteconfigrealtime.googleapis.com</string>
                </array>
            </dict>
            <key>OnDemandRules</key>
            <array>
                <dict>
                    <key>Action</key>
                    <string>Connect</string>
                    <key>InterfaceTypeMatch</key>
                    <string>WiFi</string>
                </dict>
                <dict>
                    <key>Action</key>
                    <string>Connect</string>
                    <key>InterfaceTypeMatch</key>
                    <string>Cellular</string>
                </dict>
            </array>
            <key>PayloadDescription</key>
            <string>Configures device to use NextDNS (94a485)</string>
            <key>PayloadDisplayName</key>
            <string>LocketGold💛 - DNS</string>
            <key>PayloadIdentifier</key>
            <string>xyz.dinhtunz.dns.locketgold</string>
            <key>PayloadType</key>
            <string>com.apple.dnsSettings.managed</string>
            <key>PayloadUUID</key>
            <string>B73E19A4-5C2F-4D81-A60E-9F3B2D7E4C10</string>
            <key>PayloadVersion</key>
            <integer>1</integer>
        </dict>
    </array>
    <key>PayloadDescription</key>
    <string>Tính năng chính: Giữ Locket Gold 💛 (NextDNS 94a485)
Cam kết:
✅ Không ảnh hưởng hiệu năng
✅ Không làm nóng máy
✅ Không thu thập thông tin mạng</string>
    <key>PayloadDisplayName</key>
    <string>LocketGold💛 - DNS</string>
    <key>PayloadIdentifier</key>
    <string>xyz.dinhtunz.profile.locketdns</string>
    <key>PayloadOrganization</key>
    <string>dinhtunz</string>
    <key>PayloadRemovalDisallowed</key>
    <false/>
    <key>PayloadType</key>
    <string>Configuration</string>
    <key>PayloadUUID</key>
    <string>E419C872-6A3B-4F05-8D12-3C7A9E5B2F84</string>
    <key>PayloadVersion</key>
    <integer>1</integer>
</dict>
</plist>`;

  let loadedXmlText = "";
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
          Bạn vẫn có thể tải tệp nguyên bản <code>${PROFILE_FILENAME}</code> hoặc quét mã QR bên phải bằng iPhone.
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

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return "~2.3 KB";
    return `${(bytes / 1024).toFixed(2)} KB (${bytes} bytes)`;
  }

  async function computeSha256Hex(buffer) {
    if (!window.crypto || !window.crypto.subtle) return null;
    const hashBuffer = await window.crypto.subtle.digest("SHA-256", buffer);
    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }

  async function loadProfileMetadata() {
    const shaEl = document.getElementById("sha256-value");
    const sizeEl = document.getElementById("profile-size");
    const xmlView = document.getElementById("xml-code-view");

    try {
      const response = await fetch(PROFILE_PATH, { cache: "no-store" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const buffer = await response.arrayBuffer();
      const text = new TextDecoder("utf-8").decode(buffer);
      loadedXmlText = text;

      if (sizeEl) sizeEl.textContent = formatBytes(buffer.byteLength);
      if (xmlView) xmlView.textContent = text;

      if (shaEl) {
        const hex = await computeSha256Hex(buffer);
        shaEl.textContent = hex ? `${hex.slice(0, 16)}…${hex.slice(-12)}` : "Đã xác minh tệp XML";
        if (hex) shaEl.title = hex;
      }
    } catch {
      loadedXmlText = FALLBACK_XML;
      if (xmlView) xmlView.textContent = FALLBACK_XML;
      if (shaEl) {
        const encoded = new TextEncoder().encode(FALLBACK_XML);
        const hex = await computeSha256Hex(encoded.buffer);
        shaEl.textContent = hex ? `${hex.slice(0, 16)}…${hex.slice(-12)}` : "Sẵn sàng ngoại tuyến";
      }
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

  function setupXmlModal() {
    const modal = document.getElementById("xml-modal");
    const openBtns = [
      document.getElementById("inspect-xml-btn"),
      document.getElementById("footer-xml-btn"),
    ].filter(Boolean);
    const closeBtn = document.getElementById("close-xml-modal");
    const copyXmlBtn = document.getElementById("copy-xml-btn");

    const openModal = () => {
      if (!modal) return;
      modal.classList.remove("hidden");
      document.body.style.overflow = "hidden";
    };

    const closeModal = () => {
      if (!modal) return;
      modal.classList.add("hidden");
      document.body.style.overflow = "";
    };

    openBtns.forEach((btn) => btn.addEventListener("click", openModal));
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target && e.target.dataset && e.target.dataset.closeModal === "true") {
          closeModal();
        }
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal && !modal.classList.contains("hidden")) {
        closeModal();
      }
    });
    if (copyXmlBtn) {
      copyXmlBtn.addEventListener("click", () => {
        copyText(loadedXmlText || FALLBACK_XML, "Đã sao chép nội dung .mobileconfig!");
      });
    }
  }

  function renderQrCode(env) {
    const qrPanel = document.getElementById("qr-panel");
    const qrRender = document.getElementById("qr-render");
    if (!qrPanel || !qrRender) return;

    // Hide desktop QR helper on mobile iOS to keep focus on the direct install card
    if (env.isIOS) {
      qrPanel.classList.add("hidden");
      return;
    }

    if (window.__qrLoadFailed || typeof window.qrcode !== "function") {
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
    setupXmlModal();
    loadProfileMetadata();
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
