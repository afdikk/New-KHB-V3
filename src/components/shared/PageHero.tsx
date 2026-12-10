import { motion } from "motion/react";
import type { ReactNode } from "react";

/**
 * Kepala halaman untuk halaman dalam (Layanan, Events, Repository, Gallery,
 * Kontak).
 *
 * Sebelumnya tiap halaman memakai blok `bg-dark` sendiri dengan susunan yang
 * sedikit berbeda-beda. Komponen ini menyatukan tampilannya: gradien gelap
 * dengan sorot merek, label kecil, judul besar, dan area aksi opsional.
 *
 * Varian ponsel ditangani `styles/pages-mobile.css` (kelas `khb-page-*`).
 */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  action,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  /** Tombol/aksi di sisi kanan pada layar lebar. */
  action?: ReactNode;
  /** Isi tambahan di bawah teks (mis. statistik atau breadcrumb). */
  children?: ReactNode;
}) {
  return (
    <section className="khb-page-hero relative overflow-hidden bg-dark text-white">
      {/* Sorot merek: hijau di kanan atas, indigo di kiri bawah. */}
      <div className="khb-page-hero-glow" aria-hidden="true" />
      <div className="khb-page-hero-grid" aria-hidden="true" />

      <div className="container-custom relative z-10">
        <div className="khb-page-hero-row">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="khb-page-hero-copy"
          >
            <span className="khb-page-eyebrow">
              <i aria-hidden="true" />
              {eyebrow}
            </span>
            <h1 className="khb-page-title">{title}</h1>
            {subtitle ? <p className="khb-page-sub">{subtitle}</p> : null}
            {children}
          </motion.div>

          {action ? (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="khb-page-hero-action"
            >
              {action}
            </motion.div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
