import { motion } from "motion/react";
import { Briefcase, Binoculars, Rocket, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { cmsService } from "../services/api";
import { Skeleton } from "./shared/Skeleton";
import { EcosystemSkeleton } from "./shared/CommonSkeletons";
import "../styles/design-system.css";

/**
 * Ekosistem UMKM Klinik.
 *
 * Panel merek di kiri (logo + ringkasan), lalu tiga kartu pilar di kanan.
 */
export default function Ecosystem() {
  const [cmsData, setCmsData] = useState<{ title: string; subtitle: string; image?: string; items: any[] } | null>(null);
  const [loading, setLoading] = useState(true);

  const staticItems = [
    {
      title: "Sertifikasi Halal",
      desc: "Pendampingan menyeluruh agar produk UMKM Anda memenuhi persyaratan halal dan terbit sertifikat resmi dari BPJPH.",
      icon: <Briefcase className="w-5 h-5" />,
    },
    {
      title: "Konsultasi Bisnis",
      desc: "Arahan profesional untuk strategi pemasaran, manajemen keuangan, dan peningkatan daya saing usaha Anda.",
      icon: <Binoculars className="w-5 h-5" />,
    },
    {
      title: "Perizinan Legalitas",
      desc: "Bantuan pengurusan NIB, IUMK, dan PIRT agar usaha beroperasi sah serta terhindar dari masalah hukum.",
      icon: <Rocket className="w-5 h-5" />,
    },
  ];

  useEffect(() => {
    const loadCms = async () => {
      try {
        const pages = await cmsService.getPages();
        const landingPage = pages.find((p: any) => p.slug === "landing-page");
        if (landingPage) {
          const ecosystemBlock = landingPage.content.filter((c: any) => c.type === "features")[1];
          if (ecosystemBlock?.data) {
            setCmsData({
              title: ecosystemBlock.data.title,
              subtitle: ecosystemBlock.data.subtitle,
              image: ecosystemBlock.data.image_url || "/umkmKlinik.png",
              items: ecosystemBlock.data.items,
            });
          }
        }
      } catch (error) {
        console.error("Ecosystem CMS fetch error:", error);
      } finally {
        setLoading(false);
      }
    };
    loadCms();
  }, []);

  const items = cmsData
    ? cmsData.items.map((item: any, index: number) => ({
        title: item.title || staticItems[index]?.title,
        desc: item.description || staticItems[index]?.desc,
        icon: item.icon_url ? (
          <img src={item.icon_url} alt={item.title} className="h-5 w-5 object-contain" />
        ) : (
          staticItems[index]?.icon || <Briefcase className="w-5 h-5" />
        ),
      }))
    : staticItems;

  if (loading) return <EcosystemSkeleton />;

  return (
    <section className="k-section k-eco">
      <div className="k-wrap">
        <div className="k-eco-grid">
          {/* Panel merek */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="k-eco-brand"
          >
            <span className="k-eco-brand-logo">
              <img
                src={cmsData?.image || "/umkmKlinik.png"}
                alt="UMKM Klinik"
                referrerPolicy="no-referrer"
              />
            </span>
            <span className="k-eyebrow">Program KHB</span>
            <h2 className="k-h2">{cmsData?.title?.split(":")[0] || "UMKM Klinik"}</h2>
            <p className="k-body">
              {cmsData?.subtitle ||
                "Kolaborasi Komunitas Halal Bandung dengan Ko+Lab untuk pembinaan Usaha Mikro, Kecil, dan Menengah agar naik kelas."}
            </p>
            <Link to="/layanan" className="k-link">
              Lihat semua layanan
              <ArrowRight />
            </Link>
          </motion.div>

          {/* Kartu pilar */}
          <div className="k-eco-list">
            {items.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: Math.min(idx * 0.07, 0.24), duration: 0.35 }}
                className="k-card k-card--hover k-eco-card"
              >
                <span className="k-ico k-ico--solid">{item.icon}</span>
                <div>
                  <h3 className="k-h3">{item.title}</h3>
                  <p className="k-body">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
