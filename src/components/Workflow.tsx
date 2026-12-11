import { motion } from "motion/react";
import { HandCoins, Handshake, ShieldCheck, Users, Award, Download, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { cmsService } from "../services/api";
import { WorkflowSkeleton } from "./shared/CommonSkeletons";
import "../styles/sections.css";

/**
 * Alur sertifikasi halal.
 *
 * Tampil sebagai garis waktu bersambung: nomor bulat di rel vertikal, kartu
 * di sebelahnya. Di layar lebar berubah jadi dua kolom agar tidak terlalu
 * memanjang ke bawah.
 */
export default function Workflow() {
  const [cmsData, setCmsData] = useState<{ title: string; items: any[] } | null>(null);
  const [loading, setLoading] = useState(true);

  const staticSteps = [
    {
      id: "01",
      title: "Pelaku Usaha",
      desc: "Pendaftaran mandiri oleh UMKM.",
      icon: <HandCoins size={22} />,
      active: false,
    },
    {
      id: "02",
      title: "Pendampingan PPH",
      desc: "Proses pendampingan produk halal.",
      icon: <Handshake size={22} />,
      active: false,
    },
    {
      id: "03",
      title: "Verifikasi BPJPH",
      desc: "Pemeriksaan dokumen oleh otoritas.",
      icon: <ShieldCheck size={22} />,
      active: false,
    },
    {
      id: "04",
      title: "Komite Fatwa",
      desc: "Sidang fatwa untuk ketetapan halal.",
      icon: <Users size={22} />,
      active: false,
    },
    {
      id: "05",
      title: "Terbit Sertifikat",
      desc: "BPJPH menerbitkan sertifikat resmi.",
      icon: <Award size={22} />,
      active: false,
    },
    {
      id: "06",
      title: "Unduh Sertifikat",
      desc: "Siap untuk digunakan pada produk Anda.",
      icon: <Download size={22} />,
      active: true,
      href: "/layanan",
    },
  ];

  useEffect(() => {
    const loadCms = async () => {
      try {
        const pages = await cmsService.getPages();
        const landingPage = pages.find((p: any) => p.slug === "landing-page");
        if (landingPage) {
          const workflowBlock = landingPage.content.find(
            (c: any) =>
              c.type === "features" &&
              (c.data.title?.includes("Tata Cara") || c.data.items?.length === 6)
          );

          // Hanya pakai data CMS bila benar-benar berisi langkah. Sebelumnya
          // `items` kosong membuat seluruh bagian ini tampil sebagai ruang kosong.
          if (workflowBlock?.data?.items?.length) {
            setCmsData({
              title: workflowBlock.data.title,
              items: workflowBlock.data.items,
            });
          }
        }
      } catch (error) {
        console.error("Workflow CMS fetch error:", error);
      } finally {
        setLoading(false);
      }
    };
    loadCms();
  }, []);

  const steps = cmsData
    ? cmsData.items.map((item: any, index: number) => ({
        id: `0${index + 1}`,
        title: item.title || staticSteps[index]?.title,
        desc: item.description || staticSteps[index]?.desc,
        icon: item.icon_url ? (
          <img src={item.icon_url} alt={item.title} className="h-6 w-6 object-contain" />
        ) : (
          staticSteps[index]?.icon || <HandCoins size={22} />
        ),
        active: staticSteps[index]?.active || false,
        href: staticSteps[index]?.href,
      }))
    : staticSteps;

  if (loading) {
    return <WorkflowSkeleton />;
  }

  return (
    <section className="khb-flow">
      <div className="container-custom">
        <div className="khb-flow-head">
          <div>
            <span className="khb-eyebrow">Alur Proses</span>
            <h2 className="khb-flow-title">{cmsData?.title || "Tata Cara Sertifikasi Halal"}</h2>
            <p className="khb-flow-sub">
              Enam tahap dari pendaftaran sampai sertifikat halal resmi ada di tangan Anda.
            </p>
          </div>
          <Link to="/layanan" className="khb-flow-cta">
            Mulai Pendampingan
            <ArrowRight size={16} />
          </Link>
        </div>

        <ol className="khb-flow-list">
          {steps.map((step, index) => {
            const inner = (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: Math.min(index * 0.06, 0.3), duration: 0.4 }}
                className={`khb-step${step.active ? " is-final" : ""}`}
              >
                <span className="khb-step-num">{step.id}</span>
                <span className="khb-step-ico" aria-hidden="true">
                  {step.icon}
                </span>
                <div className="khb-step-body">
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
                {step.href ? (
                  <span className="khb-step-go" aria-hidden="true">
                    <ArrowRight size={16} />
                  </span>
                ) : null}
              </motion.div>
            );

            return (
              <li key={step.id} className="khb-flow-item">
                {step.href ? (
                  <Link to={step.href} className="khb-step-link">
                    {inner}
                  </Link>
                ) : (
                  inner
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
