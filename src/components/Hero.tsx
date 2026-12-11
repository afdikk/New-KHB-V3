import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { cmsService } from "../services/api";
import { Skeleton } from "./shared/Skeleton";
import "../styles/design-system.css";

/**
 * Kepala beranda.
 *
 * Pita gelap selebar layar dengan kisi halus dan orb cahaya. Di atasnya:
 * label, judul besar, deskripsi, dua tombol, dan deretan bukti sosial.
 * Sisi kanan menampilkan gambar (bila ada) atau panel "kartu proses".
 */
export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cmsData, setCmsData] = useState<{
    headline: string;
    subheadline: string;
    sub_headline?: string;
    backgroundImage?: string;
    backgroundImages?: string[];
    stats?: { label: string; value: string }[];
  } | null>(null);
  const [loading, setLoading] = useState(true);

  const images =
    loading || !cmsData
      ? []
      : cmsData?.backgroundImages?.length
        ? cmsData.backgroundImages
        : cmsData?.backgroundImage
          ? [cmsData.backgroundImage]
          : [];

  const staticData = {
    headline: "KHB On Clinic: Business Growth",
    subheadline:
      "Akselerasi UMKM Anda melalui konsultasi bisnis mendalam, pendampingan legalitas NIB & PIRT, serta percepatan Sertifikasi Halal yang kredibel.",
  };

  useEffect(() => {
    const loadCms = async () => {
      try {
        const pages = await cmsService.getPages();
        const landingPage = pages.find((p: any) => p.slug === "landing-page");
        if (landingPage) {
          const heroBlock = landingPage.content.find((c: any) => c.type === "hero");
          if (heroBlock?.data) {
            setCmsData({
              headline: heroBlock.data.headline,
              subheadline: heroBlock.data.sub_headline ?? heroBlock.data.subheadline ?? "",
              sub_headline: heroBlock.data.sub_headline,
              backgroundImage: heroBlock.data.background_image,
              backgroundImages: heroBlock.data.background_images || [],
              stats: heroBlock.data.stats,
            });
          }
        }
      } catch (error) {
        console.error("Hero CMS fetch error:", error);
      } finally {
        setLoading(false);
      }
    };
    loadCms();

    const interval = setInterval(() => {
      if (images.length > 1) setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  const headline = cmsData?.headline || staticData.headline;
  const sub = cmsData?.sub_headline || staticData.subheadline;

  // Kata terakhir judul diberi aksen gradien.
  const words = headline.trim().split(" ");
  const headLead = words.slice(0, -2).join(" ");
  const headAccent = words.slice(-2).join(" ");

  return (
    <section className="k-hero">
      <div className="k-wrap">
        <div className="k-hero-grid">
          {/* ── Teks ─────────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="k-hero-copy"
          >
            <span className="k-eyebrow k-eyebrow--light">
              <i aria-hidden="true" /> Keluarga Selamanya
            </span>

            <h1 className="k-h1 k-hero-title">
              {loading ? (
                <>
                  <Skeleton className="mb-3 h-14 w-full rounded-xl" />
                  <Skeleton className="h-14 w-3/4 rounded-xl" />
                </>
              ) : (
                <>
                  {headLead} <span className="k-accent">{headAccent}</span>
                </>
              )}
            </h1>

            {loading ? (
              <Skeleton className="mb-6 h-5 w-5/6 rounded-lg" />
            ) : (
              <p className="k-lead k-hero-lead">{sub}</p>
            )}

            <div className="k-hero-actions">
              <Link to="/layanan" className="k-btn k-btn--primary">
                Konsultasi Sekarang
                <ArrowRight />
              </Link>
              <Link to="/join-community" className="k-btn k-btn--glass">
                Gabung Komunitas
                <ArrowUpRight />
              </Link>
            </div>

            {/* Bukti sosial ringkas */}
            <div className="k-hero-proof">
              <div>
                <strong>{cmsData?.stats?.[0]?.value || "1.200+"}</strong>
                <span>{cmsData?.stats?.[0]?.label || "Sertifikat Halal"}</span>
              </div>
              <div className="k-hero-proof-sep" aria-hidden="true" />
              <div>
                <strong>6 Tahap</strong>
                <span>Pendampingan PPH</span>
              </div>
              <div className="k-hero-proof-sep" aria-hidden="true" />
              <div>
                <strong>Gratis</strong>
                <span>Untuk UMKM binaan</span>
              </div>
            </div>
          </motion.div>

          {/* ── Visual ───────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="k-hero-visual"
          >
            <div className="k-hero-media">
              {loading ? (
                <Skeleton className="h-full w-full rounded-none" />
              ) : images.length > 0 ? (
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentIndex}
                    src={images[currentIndex]}
                    alt="Kegiatan Komunitas Halal Bandung"
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.7 }}
                    referrerPolicy="no-referrer"
                  />
                </AnimatePresence>
              ) : (
                /* Tanpa gambar: panel ringkasan proses. */
                <div className="k-hero-panel">
                  <span className="k-hero-panel-tag">
                    <Sparkles size={13} /> Alur Pendampingan
                  </span>
                  <ul>
                    {[
                      "Pendaftaran pelaku usaha",
                      "Pendampingan PPH",
                      "Verifikasi BPJPH",
                      "Sidang komite fatwa",
                      "Sertifikat halal terbit",
                    ].map((step, index) => (
                      <li key={step}>
                        <span>{String(index + 1).padStart(2, "0")}</span>
                        <em>{step}</em>
                        <CheckCircle2 aria-hidden="true" />
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
