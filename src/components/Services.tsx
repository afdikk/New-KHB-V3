import { motion } from "motion/react";
import { ShieldCheck, Scale, Megaphone, Briefcase, Users, Zap, ArrowRight, ArrowUpRight } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { cmsService } from "../services/api";
import { ServicesSkeleton } from "./shared/CommonSkeletons";
import { ConsultantModal } from "./services/ConsultantModal";
import "../styles/design-system.css";

/**
 * Halaman Layanan.
 *
 * Tiga program unggulan sebagai kartu besar bernomor, lalu layanan ekosistem
 * dalam kartu ringkas, ditutup ajakan konsultasi.
 */
export default function Services() {
  const [showModal, setShowModal] = useState(false);
  const [cmsData, setCmsData] = useState<{ hero: any; services: any[] } | null>(null);
  const [loading, setLoading] = useState(true);

  const consultants = [
    { name: "Admin Konsultasi 1", phone: "6281234567890", role: "Sertifikasi Halal & Legalitas" },
    { name: "Admin Konsultasi 2", phone: "6289876543210", role: "Branding & Digital Marketing" },
  ];

  const staticServices = [
    {
      title: "Sertifikasi Halal",
      desc: "Pendampingan menyeluruh mulai dari pendaftaran BPJPH, audit internal, hingga terbitnya sertifikat halal resmi.",
      icon: <ShieldCheck size={24} />,
      features: ["Pendampingan PPH", "Verifikasi Dokumen", "Sidang Fatwa"],
    },
    {
      title: "Legalitas Bisnis",
      desc: "Bantuan pengurusan izin usaha legal seperti NIB, IUMK, PIRT, dan regulasi bisnis lainnya untuk UMKM.",
      icon: <Scale size={24} />,
      features: ["Pengurusan NIB", "Izin PIRT", "Konsultasi Hukum"],
    },
    {
      title: "Halal Branding",
      desc: "Strategi pemasaran dan branding khusus untuk produk halal guna meningkatkan kepercayaan konsumen.",
      icon: <Megaphone size={24} />,
      features: ["Digital Strategy", "Logo Design", "Market Analysis"],
    },
  ];

  useEffect(() => {
    const loadCms = async () => {
      try {
        const pages = await cmsService.getPages();
        const servicePage = pages.find((p: any) => p.slug === "layanan");
        if (servicePage) {
          const heroBlock = servicePage.content.find((c: any) => c.type === "hero");
          const featuresBlock = servicePage.content.find((c: any) => c.type === "features");
          setCmsData({ hero: heroBlock?.data, services: featuresBlock?.data?.items || [] });
        }
      } catch (error) {
        console.error("Services CMS fetch error:", error);
      } finally {
        setLoading(false);
      }
    };
    loadCms();
  }, []);

  if (loading) return <ServicesSkeleton />;

  const mainServices = cmsData?.services.length
    ? cmsData.services.map((s: any, idx: number) => {
        const parts = (s.description || "").split("\n- ");
        return {
          title: s.title || staticServices[idx]?.title,
          desc: parts[0] || staticServices[idx]?.desc,
          icon: staticServices[idx]?.icon || <ShieldCheck size={24} />,
          features: parts.length > 1 ? parts.slice(1) : staticServices[idx]?.features,
        };
      })
    : staticServices;

  const additionalServices = [
    { title: "Konsultasi Bisnis", desc: "Sesi mentoring eksklusif dengan para ahli untuk mengoptimalkan operasional dan pertumbuhan bisnis Anda.", icon: <Briefcase size={20} /> },
    { title: "Networking", desc: "Akses ke komunitas pengusaha halal di Bandung untuk kolaborasi dan perluasan jaringan distribusi.", icon: <Users size={20} /> },
    { title: "Akselerasi Digital", desc: "Transformasi digital untuk UMKM agar siap bersaing di pasar online dan marketplace global.", icon: <Zap size={20} /> },
  ];

  const headline = cmsData?.hero?.headline;

  return (
    <div className="k-page">
      {/* ── Kepala halaman ────────────────────────────────────── */}
      <section className="k-pagehero">
        <div className="k-wrap">
          <div className="k-pagehero-row">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <span className="k-eyebrow k-eyebrow--light">
                <i aria-hidden="true" /> Layanan Kami
              </span>
              <h1 className="k-h1">
                {headline ? (
                  <>
                    {headline.split(" untuk ")[0]} untuk{" "}
                    <span className="k-accent">{headline.split(" untuk ")[1] || ""}</span>
                  </>
                ) : (
                  <>
                    Solusi terpadu untuk <span className="k-accent">pertumbuhan bisnis</span> Anda.
                  </>
                )}
              </h1>
              <p className="k-lead">
                {cmsData?.hero?.sub_headline ||
                  "Pendampingan profesional agar UMKM Anda naik kelas, legal, dan terverifikasi halal."}
              </p>

              {/* Lencana program */}
              <div className="k-program-badge">
                <img src="/umkmKlinik.png" alt="UMKM Klinik" />
                <div>
                  <strong>UMKM Klinik</strong>
                  <small>Program pendampingan KHB</small>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="k-pagehero-action"
            >
              <Link to="/kontak" className="k-btn k-btn--primary">
                Hubungi Konsultan
                <ArrowRight />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Program unggulan ──────────────────────────────────── */}
      <section className="k-section k-svc">
        <div className="k-wrap">
          <div className="k-head">
            <span className="k-eyebrow">Program Unggulan</span>
            <h2 className="k-h2">Layanan Unggulan UMKM Klinik</h2>
            <p className="k-lead">
              Pilih program pendampingan yang paling relevan dengan fase pertumbuhan bisnis Anda saat ini.
            </p>
          </div>

          <div className="k-svc-grid">
            {mainServices.map((service, idx) => (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: Math.min(idx * 0.07, 0.24), duration: 0.4 }}
                className={`k-card k-card--hover k-svc-card${idx === 0 ? " is-feature" : ""}`}
              >
                <div className="k-svc-top">
                  <span className="k-ico k-ico--solid">{service.icon}</span>
                  <span className="k-svc-num" aria-hidden="true">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="k-h3">{service.title}</h3>
                <p className="k-body">{service.desc}</p>
                {service.features?.length ? (
                  <ul className="k-svc-feats">
                    {service.features.map((f: string) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                ) : null}
                <Link to="/kontak" className="k-link k-svc-link">
                  Konsultasi {service.title}
                  <ArrowRight />
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Ekosistem ─────────────────────────────────────────── */}
      <section className="k-section k-svc-eco">
        <div className="k-wrap">
          <div className="k-head">
            <span className="k-eyebrow">Ekosistem</span>
            <h2 className="k-h2">Layanan Ekosistem Lainnya</h2>
            <p className="k-lead">
              Pendukung pertumbuhan bisnis di luar program utama — dari strategi sampai jaringan.
            </p>
          </div>

          <div className="k-grid k-grid--3">
            {additionalServices.map((service, idx) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: Math.min(idx * 0.07, 0.24), duration: 0.35 }}
                className="k-card k-card--hover k-eco-mini"
              >
                <span className="k-ico">{service.icon}</span>
                <h3 className="k-h3">{service.title}</h3>
                <p className="k-body">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Ajakan konsultasi ─────────────────────────────────── */}
      <section className="k-section">
        <div className="k-wrap">
          <div className="k-card--dark k-cta">
            <span className="k-eyebrow k-eyebrow--light">
              <i aria-hidden="true" /> Konsultasi Gratis
            </span>
            <h2 className="k-cta-title">Butuh Arahan Khusus?</h2>
            <p className="k-cta-sub">
              Ceritakan kondisi usaha Anda — tim pendamping KHB membantu memetakan langkah berikutnya,
              dari legalitas sampai sertifikasi halal.
            </p>
            <div className="k-cta-actions">
              <Link to="/kontak" className="k-btn k-btn--primary">
                Hubungi Konsultan Kami
                <ArrowRight />
              </Link>
              <button type="button" onClick={() => setShowModal(true)} className="k-btn k-btn--glass">
                Lihat Daftar Konsultan
                <ArrowUpRight />
              </button>
            </div>
          </div>
        </div>
      </section>

      <ConsultantModal showModal={showModal} setShowModal={setShowModal} consultants={consultants} />
    </div>
  );
}
