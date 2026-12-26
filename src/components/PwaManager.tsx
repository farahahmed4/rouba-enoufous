"use client";

import { useEffect, useState } from "react";
import { Download, WifiOff, X, Share } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const DISMISS_KEY = "rouba-pwa-install-dismissed";

export default function PwaManager() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showIosHint, setShowIosHint] = useState(false);
  const [isOffline, setIsOffline] = useState(false);
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Ignore registration errors gracefully
      });
    }

    const updateOnline = () => setIsOffline(!navigator.onLine);
    updateOnline();
    window.addEventListener("online", updateOnline);
    window.addEventListener("offline", updateOnline);

    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      ("standalone" in window.navigator &&
        Boolean((window.navigator as Navigator & { standalone?: boolean }).standalone));

    if (isStandalone) {
      return () => {
        window.removeEventListener("online", updateOnline);
        window.removeEventListener("offline", updateOnline);
      };
    }

    try {
      setDismissed(localStorage.getItem(DISMISS_KEY) === "1");
    } catch {
      setDismissed(false);
    }

    const ua = navigator.userAgent.toLowerCase();
    const isIos = /iphone|ipad|ipod/.test(ua);
    const isSafari = /safari/.test(ua) && !/crios|fxios|edgios/.test(ua);
    if (isIos && isSafari) {
      setShowIosHint(true);
    }

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const onAppInstalled = () => {
      setDeferredPrompt(null);
      setShowIosHint(false);
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onAppInstalled);

    return () => {
      window.removeEventListener("online", updateOnline);
      window.removeEventListener("offline", updateOnline);
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onAppInstalled);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === "accepted") {
      setDeferredPrompt(null);
    }
  };

  const handleDismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // Ignore storage error
    }
  };

  return (
    <>
      {isOffline && (
        <div
          role="status"
          dir="rtl"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 9999,
            backgroundColor: "#430B0F",
            color: "#F4ECDC",
            padding: "8px 16px",
            fontSize: "0.86rem",
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
          }}
        >
          <WifiOff size={15} />
          <span>أنتِ غير متصلة بالإنترنت حاليًّا — قد لا تظهر آخر التحديثات.</span>
        </div>
      )}

      {!dismissed && deferredPrompt && (
        <div
          dir="rtl"
          style={{
            position: "fixed",
            bottom: "16px",
            left: "16px",
            zIndex: 120,
            display: "flex",
            alignItems: "center",
            gap: "8px",
            backgroundColor: "#5B1115",
            color: "#F4ECDC",
            padding: "8px 12px 8px 8px",
            borderRadius: "999px",
            border: "1px solid rgba(199, 154, 86, 0.55)",
            boxShadow: "0 14px 32px -12px rgba(46, 36, 30, 0.5)",
          }}
        >
          <button
            type="button"
            onClick={handleInstall}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "transparent",
              color: "#F4ECDC",
              border: "none",
              cursor: "pointer",
              fontFamily: "inherit",
              fontWeight: 700,
              fontSize: "0.86rem",
              padding: "2px 4px",
            }}
          >
            <Download size={16} color="#E9CA8B" />
            <span>تثبيت التطبيق</span>
          </button>
          <button
            type="button"
            onClick={handleDismiss}
            aria-label="إغلاق"
            style={{
              width: "26px",
              height: "26px",
              borderRadius: "50%",
              border: "none",
              background: "rgba(244, 236, 220, 0.14)",
              color: "#F4ECDC",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <X size={14} />
          </button>
        </div>
      )}

      {!dismissed && !deferredPrompt && showIosHint && (
        <div
          dir="rtl"
          style={{
            position: "fixed",
            bottom: "14px",
            left: "14px",
            right: "14px",
            maxWidth: "380px",
            marginInline: "auto",
            zIndex: 120,
            backgroundColor: "#FBF6EC",
            color: "#2E241E",
            border: "1px solid #C79A56",
            borderRadius: "14px",
            padding: "12px 14px",
            boxShadow: "0 16px 36px -14px rgba(46, 36, 30, 0.35)",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            fontSize: "0.84rem",
            lineHeight: 1.5,
          }}
        >
          <Share size={18} color="#5B1115" style={{ flexShrink: 0 }} />
          <span style={{ flex: 1 }}>
            لتثبيت <strong>رُبى النفوس</strong>: اضغطي <strong>مشاركة</strong> ثم{" "}
            <strong>إضافة إلى الشاشة الرئيسية</strong>.
          </span>
          <button
            type="button"
            onClick={handleDismiss}
            aria-label="إغلاق"
            style={{
              width: "26px",
              height: "26px",
              borderRadius: "50%",
              border: "none",
              background: "rgba(91, 17, 21, 0.08)",
              color: "#5B1115",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              flexShrink: 0,
            }}
          >
            <X size={14} />
          </button>
        </div>
      )}
    </>
  );
}
