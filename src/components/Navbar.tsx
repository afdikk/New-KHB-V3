import { motion, AnimatePresence } from "motion/react";
import {
  User,
  Home,
  Sparkles,
  CalendarDays,
  Library,
  Images,
  PhoneCall,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import "../styles/landing-mobile.css";
import "../styles/design-system.css";

/**
 * Navigasi halaman pengguna KHB.
 *
 * Desktop: tautan mendatar di dalam bilah kaca yang memadat saat digulir.
 * Ponsel : lembar menu turun dari bilah, dengan kepala merek dan kartu ajakan.
 */

const MENU_META: Record<string, { icon: typeof Home; desc: string }> = {
  Home: { icon: Home, desc: "Beranda komunitas" },
  Layanan: { icon: Sparkles, desc: "Konsultasi & pendampingan" },
  Events: { icon: CalendarDays, desc: "Agenda & pelatihan" },
  Repository: { icon: Library, desc: "Template & dokumen" },
  Gallery: { icon: Images, desc: "Momen kegiatan" },
  "Contact Us": { icon: PhoneCall, desc: "Hubungi admin KHB" },
};

export default function Navbar({ pages = [] }: { pages?: any[] }) {
  const location = useLocation();
  const [isJoined, setIsJoined] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isStuck, setIsStuck] = useState(false);

  const hasPage = (title: string) =>
    pages.length === 0 || pages.some((p: any) => p.title?.toLowerCase() === title.toLowerCase());

  useEffect(() => {
    const checkStatus = () => setIsJoined(localStorage.getItem("isJoinedCommunity") === "true");
    checkStatus();
    window.addEventListener("communityStatusChanged", checkStatus);
    return () => window.removeEventListener("communityStatusChanged", checkStatus);
  }, []);

  useEffect(() => {
    const onScroll = () => setIsStuck(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  useEffect(() => {
    if (!isMenuOpen) return;
    document.body.classList.add("khb-lock");
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("khb-lock");
      window.removeEventListener("keydown", onKey);
    };
  }, [isMenuOpen]);

  useEffect(() => () => document.body.classList.remove("khb-lock"), []);

  const navLinks = [
    { name: "Home", href: "/", show: hasPage("Landing Page") },
    { name: "Layanan", href: "/layanan", show: hasPage("Layanan") },
    { name: "Events", href: "/events", show: true },
    { name: "Repository", href: "/repository", show: true },
    { name: "Gallery", href: "/galeri", show: hasPage("Galeri Komunitas") },
    { name: "Contact Us", href: "/kontak", show: hasPage("Kontak") },
  ].filter((link) => link.show);

  const isActive = (href: string) => location.pathname === href;

  return (
    <nav
      className={`khb-nav fixed top-0 left-0 right-0 z-50 md:border-b md:border-slate-100 md:bg-white/80 md:backdrop-blur-md ${
        isStuck ? "is-stuck" : ""
      }`}
    >
      <div className="container-custom khb-nav-inner flex items-center justify-between py-4">
        <Link to="/" className="khb-nav-logo flex items-center gap-2.5 relative z-10">
          <img
            src="/logo-k.png"
            alt="KHB Bandung"
            className="h-9 w-auto md:h-11"
            referrerPolicy="no-referrer"
          />
          <span className="hidden sm:flex flex-col leading-none">
            <strong className="text-[13px] md:text-sm font-extrabold tracking-tight text-dark">KHB</strong>
            <small className="text-[8px] md:text-[9px] font-bold tracking-[0.14em] text-slate-400 uppercase">
              Komunitas Halal Bandung
            </small>
          </span>
        </Link>

        {/* Navigasi desktop */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.name}
                to={link.href}
                className={`khb-toplink${active ? " is-active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5 relative z-10">
          {isJoined ? (
            <Link to="/profile" className="khb-profile" aria-label="Profil saya">
              <User size={18} />
            </Link>
          ) : (
            <Link to="/join-community" className="khb-toplink-cta hidden md:inline-flex">
              Gabung
              <ArrowUpRight size={15} />
            </Link>
          )}

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className={`khb-burger md:hidden ${isMenuOpen ? "is-open" : ""}`}
            aria-label={isMenuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={isMenuOpen}
            aria-controls="khb-mobile-menu"
          >
            <span className="khb-burger-lines" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.button
            type="button"
            key="khb-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="khb-backdrop md:hidden"
            onClick={() => setIsMenuOpen(false)}
            aria-label="Tutup menu"
            tabIndex={-1}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            key="khb-sheet"
            id="khb-mobile-menu"
            initial={{ opacity: 0, y: -14, scaleY: 0.96 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -10, scaleY: 0.97 }}
            transition={{ duration: 0.24, ease: [0.22, 0.85, 0.36, 1] }}
            style={{ transformOrigin: "top center" }}
            className="khb-sheet md:hidden"
          >
            <div className="khb-sheet-head">
              <span className="khb-sheet-mark" aria-hidden="true">
                <img src="/logo-k.png" alt="" />
              </span>
              <div className="khb-sheet-id">
                <strong>Komunitas Halal Bandung</strong>
                <span className="khb-sheet-live">
                  <i aria-hidden="true" /> Admin online
                </span>
              </div>
              <button
                type="button"
                className="khb-sheet-x"
                onClick={() => setIsMenuOpen(false)}
                aria-label="Tutup menu"
              >
                <X size={16} />
              </button>
            </div>

            <p className="khb-sheet-caption">Jelajahi halaman</p>

            <ul className="khb-menu">
              {navLinks.map((link, index) => {
                const meta = MENU_META[link.name] ?? { icon: Home, desc: "" };
                const Icon = meta.icon;
                const active = isActive(link.href);
                return (
                  <motion.li
                    key={link.name}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 + index * 0.03, duration: 0.2 }}
                  >
                    <Link
                      to={link.href}
                      className={`khb-mlink ${active ? "is-active" : ""}`}
                      aria-current={active ? "page" : undefined}
                    >
                      <span className="khb-mlink-ico" aria-hidden="true">
                        <Icon />
                      </span>
                      <span className="khb-mlink-copy">
                        <span className="khb-mlink-title">{link.name}</span>
                        <span className="khb-mlink-desc">{meta.desc}</span>
                      </span>
                      {active ? (
                        <span className="khb-mlink-now">Aktif</span>
                      ) : (
                        <ArrowRight className="khb-mlink-arrow" aria-hidden="true" />
                      )}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>

            <div className="khb-sheet-join">
              <span className="khb-sheet-join-tag">
                <i aria-hidden="true" /> Gratis
              </span>
              <strong>{isJoined ? "Profil Anda sudah aktif" : "Belum jadi anggota?"}</strong>
              <small>
                {isJoined
                  ? "Kelola data dan riwayat keanggotaan Anda."
                  : "Gabung komunitas untuk pendampingan halal dan jaringan UMKM."}
              </small>
              <Link to={isJoined ? "/profile" : "/join-community"} className="khb-sheet-join-btn">
                {isJoined ? "Buka Profil Saya" : "Join Community"}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>

            <a
              className="khb-sheet-help"
              href="https://wa.me/628122115404"
              target="_blank"
              rel="noreferrer"
            >
              <span className="khb-sheet-help-ico" aria-hidden="true">
                <PhoneCall />
              </span>
              <span>
                Butuh bantuan cepat?
                <strong>Chat admin</strong>
              </span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
