import React, { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

const defaultL = {
  nav: ["Home", "Categories", "How it works", "Heroes", "Contact"],
  joinHero: "Join now",
};

export default function MobileDrawer({
  open = true,
  onClose = () => {},
  lang = "en",
  setLang = () => {},
  L = defaultL,
}) {
  // mounted: keeps the drawer in the DOM during the exit transition
  // visible: drives the actual transform/opacity, toggled a tick after mount
  const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(false);
  const panelRef = useRef(null);
  const closeBtnRef = useRef(null);
  const triggerRef = useRef(null);
  const navHrefs = ["#home", "#categories", "#how", "#heroes", "#contact"];

  // mount/unmount + enter transition
  useEffect(() => {
    let raf, timeout;
    if (open) {
      triggerRef.current = document.activeElement;
      setMounted(true);
      raf = requestAnimationFrame(() => setVisible(true));
    } else {
      setVisible(false);
      timeout = setTimeout(() => setMounted(false), 320);
    }
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timeout);
    };
  }, [open]);

  // body scroll lock
  useEffect(() => {
    if (!mounted) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mounted]);

  // focus management + escape + tab trap
  useEffect(() => {
    if (!mounted) return;

    const focusables = () =>
      panelRef.current
        ? Array.from(
            panelRef.current.querySelectorAll(
              'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
            )
          )
        : [];

    const focusTimer = setTimeout(() => closeBtnRef.current?.focus(), 60);

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab") {
        const els = focusables();
        if (els.length === 0) return;
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      triggerRef.current?.focus?.();
    };
  }, [mounted, onClose]);

  if (!mounted) return null;

  return (
    <div
      className="fixed inset-0 z-[60] transition-opacity duration-300 ease-out"
      style={{
        opacity: visible ? 1 : 0,
        background: "rgba(4, 8, 14, 0.6)",
        backdropFilter: "blur(6px)",
      }}
      onClick={onClose}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className="absolute top-0 right-0 w-4/5 max-w-xs h-full flex flex-col gap-2 border-l border-white/10 p-6"
        style={{
          background:
            "linear-gradient(160deg, rgba(14,24,38,0.92) 0%, rgba(10,16,26,0.96) 100%)",
          backdropFilter: "blur(24px)",
          boxShadow: "-24px 0 60px -20px rgba(0,0,0,0.6)",
          transform: visible ? "translateX(0)" : "translateX(100%)",
          transition: "transform 360ms cubic-bezier(0.16, 1, 0.3, 1)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* subtle ambient glow, purely decorative */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-56 h-56 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(242,129,29,0.18) 0%, rgba(242,129,29,0) 70%)",
          }}
        />

        <div className="flex items-center justify-between mb-4">
          <span className="font-mono text-[11px] tracking-[0.2em] text-slate-500 uppercase">
            Menu
          </span>
          <button
            ref={closeBtnRef}
            className="text-white rounded-full p-1.5 transition-all duration-200 hover:bg-white/10 hover:rotate-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f2811d]"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex flex-col gap-1">
          {navHrefs.map((h, i) => (
            <a
              key={h}
              href={h}
              onClick={onClose}
              className="group relative text-white font-bold text-lg py-2.5 px-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f2811d] rounded-md"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(10px)",
                transition: `opacity 320ms ease ${90 + i * 55}ms, transform 320ms cubic-bezier(0.16,1,0.3,1) ${
                  90 + i * 55
                }ms`,
              }}
            >
              <span className="relative z-10 flex items-center gap-3">
                <span className="font-mono text-xs text-[#f2811d]/70 group-hover:text-[#f2811d] transition-colors">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="group-hover:text-[#f2811d] transition-colors">
                  {L.nav[i]}
                </span>
              </span>
            </a>
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-5 pt-6 border-t border-white/10">
          <div className="relative flex bg-white/5 backdrop-blur border border-white/10 rounded-full p-1 w-fit">
            <span
              aria-hidden="true"
              className="absolute top-1 bottom-1 rounded-full bg-[#f2811d] transition-transform duration-300 ease-out"
              style={{
                width: "calc(50% - 4px)",
                transform: lang === "en" ? "translateX(0)" : "translateX(calc(100% + 8px))",
              }}
            />
            {["en", "hi"].map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`relative z-10 px-3.5 py-1.5 rounded-full font-mono text-xs font-semibold transition-colors duration-200 focus:outline-none ${
                  lang === l ? "text-[#1a1206]" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {l === "en" ? "EN" : "हिं"}
              </button>
            ))}
          </div>

          <a
            href="#join"
            onClick={onClose}
            className="relative overflow-hidden px-4 py-3.5 rounded-lg bg-[#f2811d] text-center text-[#1a1206] font-bold transition-transform duration-200 active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            <span className="relative z-10">{L.joinHero}</span>
            <span
              aria-hidden="true"
              className="absolute inset-0 -translate-x-full hover:translate-x-0 transition-transform duration-500"
              style={{
                background:
                  "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.35) 50%, rgba(255,255,255,0) 100%)",
              }}
            />
          </a>
        </div>
      </div>
    </div>
  );
}