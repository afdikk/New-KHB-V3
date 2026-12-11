import { motion } from "motion/react";
import { HandCoins, Handshake, ShieldCheck, Users, Award, Download, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { cmsService } from "../services/api";
import { WorkflowSkeleton } from "./shared/CommonSkeletons";
import "../styles/design-system.css";

/**
 * Alur sertifikasi halal.
 *
 * Kartu langkah berderet dalam satu baris di layar lebar (6 kolom) dengan
 * garis penghubung, dan bertumpuk rapi di ponsel.
 */
export default function Workflow() {
  const [cmsData, setCmsData] = useState<{ title: string; items: any[] } | null>(null);
  const [loading, setLoading] = useState(true);

  const staticSteps = [
    { id: "01", title: "Pelaku Usaha", desc: "Pendaftaran mandiri oleh UMKM.", icon: <HandCoins size={20} />, active: false },
    { id: "02", title: "Pendampingan PPH", desc: "Proses pendampingan produk halal.", icon: <Handshake size={20} />, active: false },
    { id: "03", title: "Verifikasi BPJPH", desc: "Pemeriksaan dokumen oleh otoritas.", icon: <ShieldCheck size={20} />, active: false },
    { id: "04", title: "Komite Fatwa", desc: "Sidang fatwa untuk ketetapan halal.", icon: <Users size={20} />, active: false },
    { id: "05", title: "Terbit Sertifikat", desc: "BPJPH menerbitkan sertifikat resmi.", icon: <Award size={20} />, active: false },
    { id: "06", title: "Unduh Sertifikat", desc: "Siap untuk digunakan pada produk Anda.", icon: <Download size={20} />, active: true, href: "/layanan" },
  ];

  useEffect(() => {
    const loadCms = async () => {
      try {
        const pages = await cmsService.getPages();
        const landingPage = pages.find((p: any) => p.slug === "landing-page");
        if (landingPage) {
          const block = landingPage.content.find(
            (c: any) => c.type === "features" && (c.data.title?.includes("Tata Cara") || c.data.items?.length === 6),
          );
          // Hanya pakai data CMS bila berisi langkah; items kosong membuat
          // bagian ini tampil sebagai ruang kosong.
          if (block?.data?.items?.length) {
            setCmsData({ title: block.data.title, items: block.data.items });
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
          <img src={item.icon_url} alt={item.title} className="h-5 w-5 object-contain" />
        ) : (
          staticSteps[index]?.icon || <HandCoins size={20} />
        ),
        active: staticSteps[index]?.active || false,
        href: staticSteps[index]?.href,
      }))
    : staticSteps;

  if (loading) return <WorkflowSkeleton />;

  return (
    <section className="k-section k-flow">
      <div className="k-wrap">
        <div className="k-head k-head--row">
          <div>
            <span className="k-eyebrow">Alur Proses</span>
            <h2 className="k-h2">{cmsData?.title || "Tata Cara Sertifikasi Halal"}</h2>
            <p className="k-lead">
              Enam tahap dari pendaftaran sampai sertifikat halal resmi ada di tangan Anda.
            </p>
          </div>
          <Link to="/layanan" className="k-btn k-btn--primary">
            Mulai Pendampingan
            <ArrowRight />
          </Link>
        </div>

        <ol className="k-flow-list">
          {steps.map((step, index) => {
            const inner = (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: Math.min(index * 0.05, 0.28), duration: 0.35 }}
                className={`k-step${step.active ? " is-final" : ""}`}
              >
                <span className="k-step-num">{step.id}</span>
                <span className="k-step-ico" aria-hidden="true">
                  {step.icon}
                </span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
                {step.href ? (
                  <span className="k-step-go" aria-hidden="true">
                    <ArrowRight size={14} />
                  </span>
                ) : null}
              </motion.div>
            );

            return (
              <li key={step.id} className="k-flow-item">
                {step.href ? (
                  <Link to={step.href} className="k-step-link">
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
