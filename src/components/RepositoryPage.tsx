import { motion, AnimatePresence } from "motion/react";
import { useSearchParams, Link, useNavigate } from "react-router-dom";
import { Search, Plus, FolderOpen } from "lucide-react";
import { useState, useEffect } from "react";
import { cmsService } from "../services/api";
import { RepositorySkeleton } from "./shared/RepositorySkeletons";
import { RepositoryItem } from "./repository/RepositoryItem";
import "../styles/design-system.css";

/**
 * Halaman Repository — perpustakaan aset digital KHB.
 *
 * Kepala gelap ringkas, bilah tab yang menempel, lalu daftar aset.
 */
export default function RepositoryPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState(searchParams.get("tab") || "Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [cmsData, setCmsData] = useState<any[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCms = async () => {
      try {
        const pages = await cmsService.getPages();
        const repoPage = pages.find((p: any) => p.slug === "repository");
        if (repoPage) {
          const block = repoPage.content.find((c: any) => c.type === "templates" || c.type === "repository");
          setCmsData(block?.data?.items || []);
        }
      } catch (error) {
        console.error("Repository CMS fetch error:", error);
      } finally {
        setLoading(false);
      }
    };
    loadCms();
  }, []);

  const items = cmsData || [];
  const tabs = ["Semua", ...Array.from(new Set(items.map((i: any) => i.category).filter(Boolean)))];

  const filtered = items.filter((item: any) => {
    const matchesTab = activeTab === "Semua" || item.category === activeTab;
    const matchesSearch = item.title?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  /** Unduh aset: buka tautan berkas bila ada. */
  const handleDownload = (e: React.MouseEvent, item: any) => {
    e.stopPropagation();
    const url = item.file_url || item.download_url || item.preview_url;
    if (url) window.open(url, "_blank", "noopener,noreferrer");
  };

  /** Pratinjau: buka halaman detail aset. */
  const handlePreview = (item: any) => {
    navigate(`/repository/${item.id}`);
  };

  if (loading) return <RepositorySkeleton />;

  return (
    <div className="k-page">
      {/* ── Kepala ────────────────────────────────────────────── */}
      <section className="k-pagehero">
        <div className="k-wrap">
          <div className="k-pagehero-row">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <span className="k-eyebrow k-eyebrow--light">
                <i aria-hidden="true" /> Digital Assets
              </span>
              <h1 className="k-h1">
                Digital <span className="k-accent">Library.</span>
              </h1>
              <p className="k-lead">
                Pusat sumber daya digital KHB — template, panduan, dan dokumen pendukung usaha Anda.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="k-pagehero-action"
            >
              <Link to="/request-template" className="k-btn k-btn--primary">
                <Plus />
                Request Template
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Tab & pencarian ───────────────────────────────────── */}
      <div className="k-toolbar">
        <div className="k-wrap">
          <div className="k-toolbar-row">
            <div className="k-filters" role="tablist" aria-label="Kategori aset">
              {tabs.map((tab: any) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab}
                  onClick={() => {
                    setActiveTab(tab);
                    setSearchParams({ tab });
                  }}
                  className={`k-filter${activeTab === tab ? " is-active" : ""}`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="k-search">
              <Search aria-hidden="true" />
              <input
                type="search"
                placeholder="Cari aset digital..."
                aria-label="Cari aset digital"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── Daftar aset ───────────────────────────────────────── */}
      <section className="k-section k-events-list">
        <div className="k-wrap">
          <AnimatePresence mode="popLayout">
            {filtered.length > 0 ? (
              <motion.div layout className="k-grid k-grid--3">
                {filtered.map((item: any) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.26 }}
                  >
                    <RepositoryItem
                      item={item}
                      handleDownload={handleDownload}
                      onPreview={handlePreview}
                    />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="k-empty">
                <span className="k-empty-ico" aria-hidden="true">
                  <FolderOpen size={22} />
                </span>
                <strong>Aset tidak ditemukan</strong>
                <p>Coba gunakan kata kunci atau filter lain.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
