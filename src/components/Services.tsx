import { motion } from "motion/react";
import { ShieldCheck, Scale, Megaphone, Briefcase, Users, Zap, ArrowRight } from "lucide-react";
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { cmsService } from "../services/api";
import { ServicesSkeleton } from "./shared/CommonSkeletons";
import { ServiceCard } from "./services/ServiceCard";
import { ConsultantModal } from "./services/ConsultantModal";
import { PageHero } from "./shared/PageHero";
import "../styles/pages-mobile.css";

export default function Services() {
  const [showModal, setShowModal] = useState(false);
  const [cmsData, setCmsData] = useState<{ hero: any; services: any[] } | null>(null);
  const [loading, setLoading] = useState(true);

  const consultants = [
    { name: "Admin Konsultasi 1", phone: "6281234567890", role: "Sertifikasi Halal & Legalitas" },
    { name: "Admin Konsultasi 2", phone: "6289876543210", role: "Branding & Digital Marketing" }
  ];

  const staticServices = [
    {
      title: "Sertifikasi Halal",
      desc: "Pendampingan menyeluruh mulai dari pendaftaran BPJPH, audit internal, hingga terbitnya sertifikat halal resmi.",
      icon: <ShieldCheck size={32} />,
      color: "bg-primary",
      features: ["Pendampingan PPH", "Verifikasi Dokumen", "Sidang Fatwa"]
    },
    {
      title: "Legalitas Bisnis",
      desc: "Bantuan pengurusan izin usaha legal seperti NIB, IUMK, PIRT, dan regulasi bisnis lainnya untuk UMKM.",
      icon: <Scale size={32} />,
      color: "bg-secondary",
      features: ["Pengurusan NIB", "Izin PIRT", "Konsultasi Hukum"]
    },
    {
      title: "Halal Branding",
      desc: "Strategi pemasaran dan branding khusus untuk produk halal guna meningkatkan kepercayaan konsumen.",
      icon: <Megaphone size={32} />,
      color: "bg-indigo-500",
      features: ["Digital Strategy", "Logo Design", "Market Analysis"]
    }
  ];

  useEffect(() => {
    const loadCms = async () => {
      try {
        const pages = await cmsService.getPages();
        const servicePage = pages.find((p: any) => p.slug === "layanan");
        if (servicePage) {
          const heroBlock = servicePage.content.find((c: any) => c.type === "hero");
          const featuresBlock = servicePage.content.find((c: any) => c.type === "features");

          setCmsData({
            hero: heroBlock?.data,
            services: featuresBlock?.data?.items || []
          });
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

  const mainServices = cmsData?.services.length ? cmsData.services.map((s, idx) => {
    const parts = s.description.split("\n- ");
    const desc = parts[0];
    const features = parts.slice(1);
    return {
      title: s.title || staticServices[idx]?.title,
      desc: desc || staticServices[idx]?.desc,
      icon: staticServices[idx]?.icon || <ShieldCheck size={32} />,
      color: staticServices[idx]?.color || "bg-primary",
      features: features.length ? features : staticServices[idx]?.features
    };
  }) : staticServices;

  const additionalServices = [
    {
      title: "Konsultasi Bisnis",
      desc: "Sesi mentoring eksklusif dengan para ahli untuk mengoptimalkan operasional dan pertumbuhan bisnis Anda.",
      icon: <Briefcase size={24} />
    },
    {
      title: "Networking",
      desc: "Akses ke komunitas pengusaha halal di Bandung untuk kolaborasi dan perluasan jaringan distribusi.",
      icon: <Users size={24} />
    },
    {
      title: "Akselerasi Digital",
      desc: "Transformasi digital untuk UMKM agar siap bersaing di pasar online dan marketplace global.",
      icon: <Zap size={24} />
    }
  ];

  return (
    <div className="khb-page-shell pt-20">
      <PageHero
        eyebrow="Layanan Kami"
        title={
          cmsData?.hero?.headline ? (
            <>
              {cmsData.hero.headline.split(" untuk ")[0]} untuk{" "}
              <span className="text-primary">{cmsData.hero.headline.split(" untuk ")[1]}</span>
            </>
          ) : (
            <>
              Solusi Terpadu untuk <span className="text-primary">Pertumbuhan Bisnis</span> Anda.
            </>
          )
        }
        subtitle={
          cmsData?.hero?.sub_headline ||
          "Kami menyediakan berbagai layanan pendampingan profesional untuk memastikan bisnis UMKM Anda naik kelas, legal, dan terverifikasi halal."
        }
        action={
          <Link to="/kontak" className="khb-page-hero-cta">
            Hubungi Konsultan
            <ArrowRight size={17} />
          </Link>
        }
      >
        {/* Logo UMKM Klinik sebagai penanda program. */}
        <div className="khb-page-hero-badge">
          <img src="/umkmKlinik.png" alt="UMKM Klinik" />
          <div>
            <strong>UMKM Klinik</strong>
            <small>Program pendampingan KHB</small>
          </div>
        </div>
      </PageHero>

      {/* ══ LAYANAN UNGGULAN ══════════════════════════════════════════════ */}
      <section className="khb-svc">
        <div className="container-custom">
          <div className="khb-svc-head">
            <div>
              <span className="khb-eyebrow">Program Unggulan</span>
              <h2 className="khb-svc-title">Layanan Unggulan UMKM Klinik</h2>
              <p className="khb-svc-sub">
                Pilih program pendampingan yang paling relevan dengan fase pertumbuhan bisnis Anda
                saat ini.
              </p>
            </div>
          </div>

          <div className="khb-svc-grid">
            {mainServices.map((service, idx) => (
              <ServiceCard key={service.title} service={service} idx={idx} setShowModal={setShowModal} />
            ))}
          </div>
        </div>
      </section>

      {/* ══ LAYANAN EKOSISTEM ═════════════════════════════════════════════ */}
      <section className="khb-eco-section">
        <div className="container-custom">
          <div className="khb-svc-head">
            <div>
              <span className="khb-eyebrow">Ekosistem</span>
              <h2 className="khb-svc-title">Layanan Ekosistem Lainnya</h2>
              <p className="khb-svc-sub">
                Pendukung pertumbuhan bisnis Anda di luar program utama — dari pendampingan strategi
                sampai perluasan jaringan.
              </p>
            </div>
          </div>

          <div className="khb-eco-grid">
            {additionalServices.map((service, idx) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: Math.min(idx * 0.08, 0.3), duration: 0.4 }}
                className="khb-eco-card"
              >
                <div className="khb-eco-ico">{service.icon}</div>
                <div>
                  <h4>{service.title}</h4>
                  <p>{service.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-white">
        <div className="container-custom">
          <div className="khb-cta">
            <span className="khb-cta-eyebrow">
              <i aria-hidden="true" /> Konsultasi Gratis
            </span>
            <h2>Butuh Arahan Khusus?</h2>
            <p>
              Ceritakan kondisi usaha Anda — tim pendamping KHB akan membantu memetakan langkah
              berikutnya, dari legalitas sampai sertifikasi halal.
            </p>
            <div className="khb-cta-actions">
              <Link to="/kontak" className="khb-cta-primary">
                Hubungi Konsultan Kami
                <ArrowRight size={17} />
              </Link>
              <button type="button" onClick={() => setShowModal(true)} className="khb-cta-ghost">
                Lihat Daftar Konsultan
              </button>
            </div>
          </div>
        </div>
      </section>

      <ConsultantModal showModal={showModal} setShowModal={setShowModal} consultants={consultants} />
    </div>
  );
}
