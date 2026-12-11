import { motion, AnimatePresence } from "motion/react";
import { GalleryPageSkeleton } from "./shared/GallerySkeletons";
import { ImageIcon } from "lucide-react";
import React, { useState, useEffect } from "react";
import { cmsService } from "../services/api";
import { GalleryImageCard } from "./gallery/GalleryImageCard";
import { GalleryDetailModal } from "./gallery/GalleryDetailModal";
import "../styles/design-system.css";

interface GalleryImage {
  id: string | number;
  src: string;
  title: string | null;
  category: string | null;
  desc: string | null;
  location: string | null;
  time: string | null;
}

export default function GalleryPage() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [headerInfo, setHeaderInfo] = useState({ title: "Galeri Komunitas", subtitle: "" });
  const [filter, setFilter] = useState("All");
  const [selectedImg, setSelectedImg] = useState<GalleryImage | null>(null);
  
  const categories = ["All", ...Array.from(new Set(
    images.map(img => img.category).filter((c): c is string => !!c)
  ))];

  useEffect(() => {
    const loadGallery = async () => {
      try {
        const pages = await cmsService.getPages();
        const galleryPage = pages.find((p: any) => p.slug === "galeri-komunitas");
        if (galleryPage) {
          const galleryBlock = galleryPage.content.find((c: any) => c.type === "gallery");
          if (galleryBlock) {
            setHeaderInfo({
              title: galleryBlock.data.title || "Galeri Komunitas",
              subtitle: galleryBlock.data.subtitle || ""
            });

            const transformedImages = galleryBlock.data.images.map((img: any, index: number) => {
              const caption = img.caption?.trim();
              const hasCaption = !!caption;
              const hasCustomData = !!img.image_title || !!img.category || !!img.description || !!img.location || !!img.time || hasCaption;

              return {
                id: index,
                src: img.url,
                title: hasCustomData ? (img.image_title || caption || `Dokumentasi #${index + 1}`) : null,
                category: hasCustomData ? (img.category || (hasCaption ? "Umum" : "Lainnya")) : null,
                desc: hasCustomData ? (img.description || caption || "Dokumentasi kebersamaan Komunitas Halal Bandung.") : null,
                location: hasCustomData ? (img.location || "Lokasi kegiatan tidak dicantumkan.") : null,
                time: hasCustomData ? (img.time || "Waktu kegiatan bersifat internal.") : null
              };
            });
            setImages(transformedImages);
          }
        }
      } catch (error) {
        console.error("Failed to fetch gallery:", error);
      } finally {
        setLoading(false);
      }
    };
    loadGallery();
  }, []);

  const filteredImages = filter === "All" ? images : images.filter(img => img.category === filter);

  const nextImage = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!selectedImg || filteredImages.length <= 1) return;
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImg.id);
    const nextIndex = (currentIndex + 1) % filteredImages.length;
    setSelectedImg(filteredImages[nextIndex]);
  };

  const prevImage = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!selectedImg || filteredImages.length <= 1) return;
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImg.id);
    const prevIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
    setSelectedImg(filteredImages[prevIndex]);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedImg) return;
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
      if (e.key === "Escape") setSelectedImg(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImg, filteredImages]);

  if (loading) return <GalleryPageSkeleton />;

  return (
    <div className="k-page">
      <section className="k-pagehero">
        <div className="k-wrap">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="k-eyebrow k-eyebrow--light">
              <i aria-hidden="true" /> Dokumentasi
            </span>
            <h1 className="k-h1">{headerInfo.title}</h1>
            <p className="k-lead">{headerInfo.subtitle}</p>
          </motion.div>
        </div>
      </section>

      <div className="k-toolbar">
        <div className="k-wrap">
          <div className="k-filters" role="tablist" aria-label="Kategori galeri">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                onClick={() => setFilter(cat)}
                className={`k-filter${filter === cat ? " is-active" : ""}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="k-section">
        <div className="k-wrap">
          {filteredImages.length > 0 ? (
            <motion.div layout className="k-gallery-grid">
              <AnimatePresence mode="popLayout">
                {filteredImages.map((img) => (
                  <GalleryImageCard key={img.id} img={img} setSelectedImg={setSelectedImg} />
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="k-empty">
              <span className="k-empty-ico" aria-hidden="true">
                <ImageIcon size={22} />
              </span>
              <strong>Belum ada foto</strong>
              <p>Dokumentasi untuk kategori ini belum tersedia.</p>
            </div>
          )}
        </div>
      </section>

      <GalleryDetailModal 
        selectedImg={selectedImg} 
        setSelectedImg={setSelectedImg}
        onNext={nextImage}
        onPrev={prevImage}
        hasNextPrev={filteredImages.length > 1}
      />
    </div>
  );
}
