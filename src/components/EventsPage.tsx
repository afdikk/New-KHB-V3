import { motion, AnimatePresence } from "motion/react";
import { EventsGridSkeleton, FilterPillsSkeleton } from "./shared/EventSkeletons";
import { Search, CalendarX } from "lucide-react";
import { useState, useEffect } from "react";
import { cmsService } from "../services/api";
import { EventCard } from "./events/EventCard";
import "../styles/design-system.css";

/**
 * Halaman daftar Events.
 *
 * Kepala gelap ringkas, bilah filter yang menempel saat digulir, lalu kisi
 * kartu kegiatan.
 */
export default function EventsPage() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [cmsData, setCmsData] = useState<{ hero: any; events: any[] } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCms = async () => {
      try {
        const [pages, posts] = await Promise.all([cmsService.getPages(), cmsService.getPosts()]);
        const eventPage = pages.find((p: any) => p.slug === "events");
        const events = posts
          .filter((p: any) => p.category === "Event")
          .map((p) => {
            const content = p.content?.[0] || {};
            const eventLabels = content.event_labels || [];
            return {
              id: p.id,
              title: p.title,
              category: eventLabels.length > 0 ? eventLabels[0] : p.category,
              labels: eventLabels,
              date: content.event_date || "TBA",
              location: content.location_name || "TBA",
              attendees: content.quota ? `${content.quota} Peserta` : "TBA",
              image: content.featured_image || "",
              rawDate: content.event_date || "",
            };
          });

        const heroBlock = eventPage?.content?.find((c: any) => c.type === "hero");
        setCmsData({ hero: heroBlock?.data, events });
      } catch (error) {
        console.error("Events CMS fetch error:", error);
      } finally {
        setLoading(false);
      }
    };
    loadCms();
  }, []);

  const events = cmsData?.events || [];
  const categories = ["Semua", ...Array.from(new Set(events.map((e: any) => e.category).filter(Boolean)))];

  const filteredEvents = events.filter((item: any) => {
    const matchesCategory = activeCategory === "Semua" || item.category === activeCategory;
    const matchesSearch = item.title?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="k-page">
      {/* ── Kepala halaman ────────────────────────────────────── */}
      <section className="k-pagehero">
        <div className="k-wrap">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="k-eyebrow k-eyebrow--light">
              <i aria-hidden="true" /> Agenda Kegiatan
            </span>
            <h1 className="k-h1">
              Events & <span className="k-accent">Workshop.</span>
            </h1>
            <p className="k-lead">
              {cmsData?.hero?.sub_headline ||
                "Ikuti berbagai kegiatan edukatif dan kolaboratif untuk mempercepat pertumbuhan bisnis UMKM Anda."}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Bilah filter ──────────────────────────────────────── */}
      <div className="k-toolbar">
        <div className="k-wrap">
          <div className="k-toolbar-row">
            {loading ? (
              <FilterPillsSkeleton />
            ) : (
              <div className="k-filters" role="tablist" aria-label="Kategori event">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`k-filter${activeCategory === cat ? " is-active" : ""}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}

            <div className="k-search">
              <Search aria-hidden="true" />
              <input
                type="search"
                placeholder="Cari event..."
                aria-label="Cari event"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── Daftar event ──────────────────────────────────────── */}
      <section className="k-section k-events-list">
        <div className="k-wrap">
          {loading ? (
            <EventsGridSkeleton />
          ) : (
            <AnimatePresence mode="popLayout">
              {filteredEvents.length > 0 ? (
                <motion.div layout className="k-grid k-grid--3">
                  {filteredEvents.map((item: any) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.26 }}
                    >
                      <EventCard item={item} />
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="k-empty">
                  <span className="k-empty-ico" aria-hidden="true">
                    <CalendarX size={22} />
                  </span>
                  <strong>Event tidak ditemukan</strong>
                  <p>Coba gunakan kata kunci atau kategori lain.</p>
                  <button
                    type="button"
                    className="k-btn k-btn--ghost k-btn--sm"
                    onClick={() => {
                      setActiveCategory("Semua");
                      setSearchQuery("");
                    }}
                  >
                    Reset filter
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </div>
      </section>
    </div>
  );
}
