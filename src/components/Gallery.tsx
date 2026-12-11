import { motion, AnimatePresence } from "motion/react";
import { GalleryGridSkeleton } from "./shared/GallerySkeletons";
import { ArrowUpRight, ImageIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { cmsService } from "../services/api";
import "../styles/design-system.css";

interface GalleryImage {
  id: string | number;
  src: string;
  title: string;
  category: string;
  desc: string;
}

/** Sorotan galeri di beranda: kisi gambar atau keadaan kosong yang informatif. */
export default function Gallery() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadGallery = async () => {
      try {
        const pages = await cmsService.getPages();
        const galleryPage = pages.find((p: any) => p.slug === "galeri-komunitas");
        if (galleryPage) {
          const galleryBlock = galleryPage.content.find((c: any) => c.type === "gallery");
          if (galleryBlock?.data?.images?.length) {
            setImages(
              galleryBlock.data.images.slice(0, 8).map((img: any, index: number) => {
                const caption = img.caption?.trim();
                return {
                  id: index,
                  src: img.url,
                  title: caption || "",
                  category: caption ? "Umum" : "",
                  desc: caption || "",
                };
              }),
            );
          }
        }
      } catch (error) {
        console.error("Failed to fetch landing gallery:", error);
      } finally {
        setLoading(false);
      }
    };
    loadGallery();
  }, []);

  if (loading) {
    return (
      <section className="k-section">
        <div className="k-wrap">
          <GalleryGridSkeleton />
        </div>
      </section>
    );
  }

  return (
    <section className="k-section k-gallery">
      <div className="k-wrap">
        <div className="k-head k-head--row">
          <div>
            <span className="k-eyebrow">Community Moments</span>
            <h2 className="k-h2">Galeri Komunitas Halal Bandung</h2>
            <p className="k-lead">Momen pelatihan, pendampingan, dan kolaborasi anggota KHB.</p>
          </div>
          <Link to="/galeri" className="k-link">
            Lihat semua
            <ArrowUpRight />
          </Link>
        </div>

        {images.length > 0 ? (
          <motion.div layout className="k-gallery-grid">
            <AnimatePresence mode="popLayout">
              {images.map((img) => (
                <motion.div
                  key={img.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28 }}
                >
                  <Link to="/galeri" className="k-gallery-item">
                    <div className="k-media">
                      <img src={img.src} alt={img.title || "Galeri KHB"} referrerPolicy="no-referrer" />
                    </div>
                    {img.title ? (
                      <span className="k-gallery-cap">{img.title}</span>
                    ) : null}
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="k-empty">
            <span className="k-empty-ico" aria-hidden="true">
              <ImageIcon size={22} />
            </span>
            <strong>Dokumentasi segera hadir</strong>
            <p>
              Foto kegiatan komunitas sedang kami siapkan. Sementara itu, Anda tetap bisa mengikuti
              agenda terdekat lewat halaman Events.
            </p>
            <Link to="/events" className="k-btn k-btn--ghost k-btn--sm">
              Lihat Agenda Kegiatan
              <ArrowUpRight />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
