import { Phone, Mail, MapPin, MessageCircle, Send, Clock, ArrowUpRight, User, Tag, PenLine } from "lucide-react";
import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { cmsService } from "../services/api";
import { ContactModals } from "./contact/ContactModals";
import "../styles/design-system.css";

/**
 * Halaman Kontak.
 *
 * Kepala ringkas, lalu dua kolom: formulir pesan di kiri dan kartu informasi
 * (WhatsApp, email, lokasi, jam operasional) di kanan.
 */
export default function ContactUs() {
  const [cmsData, setCmsData] = useState<any>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedChannel, setSelectedChannel] = useState<"wa" | "email">("wa");
  const [activeModal, setActiveModal] = useState<"selection" | "form-result" | null>(null);
  const [formState, setFormState] = useState({ name: "", subject: "", message: "", method: "wa" as "wa" | "email" });

  useEffect(() => {
    const loadCms = async () => {
      try {
        const pages = await cmsService.getPages();
        const contactPage = pages.find((p: any) => p.slug === "kontak");
        if (contactPage) {
          const heroBlock = contactPage.content.find((c: any) => c.type === "hero");
          const contactsBlock = contactPage.content.find((c: any) => c.type === "contacts");
          setCmsData({ hero: heroBlock?.data, contacts: contactsBlock?.data });
        }
      } catch (error) {
        console.error("Contact CMS fetch error:", error);
      }
    };
    loadCms();
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSelectedChannel(formState.method);
    setActiveModal("selection");
  };

  const phones: string[] = cmsData?.contacts?.phone_numbers?.length
    ? cmsData.contacts.phone_numbers
    : ["+62 812-3456-7890", "+62 812-9876-5432"];

  const emails: string[] = cmsData?.contacts?.emails?.length
    ? cmsData.contacts.emails
    : ["info@khb-bandung.com", "support@khb-bandung.com"];

  const workingHours = cmsData?.contacts?.working_hours?.split("_") || ["Senin - Jumat", "08:00 - 17:00"];

  /** Tautan WhatsApp: dari formulir (pesan terisi) atau langsung ke nomor. */
  const getWaLink = (phone: string, isFromForm: boolean) => {
    const clean = phone.replace(/[^0-9]/g, "");
    if (!isFromForm) return `https://wa.me/${clean}`;
    const text = `Halo KHB, saya ${formState.name}.\n\n${formState.subject}\n\n${formState.message}`;
    return `https://wa.me/${clean}?text=${encodeURIComponent(text)}`;
  };

  /** Tautan email: dari formulir (subjek & isi terisi) atau langsung. */
  const getEmailLink = (email: string, isFromForm: boolean) => {
    if (!isFromForm) return `mailto:${email}`;
    const subject = encodeURIComponent(formState.subject || "Pertanyaan dari situs KHB");
    const body = encodeURIComponent(`Nama: ${formState.name}\n\n${formState.message}`);
    return `mailto:${email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="k-page">
      {/* ── Kepala ────────────────────────────────────────────── */}
      <section className="k-pagehero">
        <div className="k-wrap">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="k-eyebrow k-eyebrow--light">
              <i aria-hidden="true" /> Contact Us
            </span>
            <h1 className="k-h1">
              Mari <span className="k-accent">berdiskusi.</span>
            </h1>
            <p className="k-lead">
              {cmsData?.hero?.sub_headline ||
                "Punya pertanyaan tentang sertifikasi halal atau ingin bergabung dengan komunitas? Kami siap membantu pertumbuhan bisnis Anda."}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Formulir + info ───────────────────────────────────── */}
      <section className="k-section">
        <div className="k-wrap">
          <div className="k-contact-grid">
            {/* Formulir */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45 }}
              className="k-card k-contact-form"
            >
              <span className="k-eyebrow">Formulir Kontak</span>
              <h2 className="k-h2">Kirim Pesan</h2>
              <p className="k-body k-contact-form-sub">
                Isi formulir di bawah — pesan Anda diteruskan langsung ke admin KHB.
              </p>

              <form onSubmit={handleFormSubmit} className="k-contact-fields">
                <div className="k-contact-row">
                  <label className="k-field">
                    <span className="k-label">Nama Lengkap</span>
                    <span className="k-field-ico" aria-hidden="true">
                      <User size={16} />
                    </span>
                    <input
                      type="text"
                      required
                      placeholder="Masukkan nama Anda"
                      className="k-input k-input--ico"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    />
                  </label>

                  <label className="k-field">
                    <span className="k-label">Subjek</span>
                    <span className="k-field-ico" aria-hidden="true">
                      <Tag size={16} />
                    </span>
                    <input
                      type="text"
                      required
                      placeholder="Apa yang ingin Anda tanyakan?"
                      className="k-input k-input--ico"
                      value={formState.subject}
                      onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    />
                  </label>
                </div>

                <label className="k-field">
                  <span className="k-label">Pesan</span>
                  <span className="k-field-ico k-field-ico--top" aria-hidden="true">
                    <PenLine size={16} />
                  </span>
                  <textarea
                    required
                    rows={5}
                    placeholder="Tuliskan pesan Anda di sini..."
                    className="k-input k-input--ico"
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  />
                </label>

                <div>
                  <span className="k-label k-label--block">Pilih Metode Kontak</span>
                  <div className="k-methods">
                    {[
                      { key: "wa" as const, label: "WhatsApp", desc: "Balas lebih cepat", icon: <MessageCircle size={17} /> },
                      { key: "email" as const, label: "Email", desc: "Untuk pesan panjang", icon: <Mail size={17} /> },
                    ].map((method) => {
                      const active = formState.method === method.key;
                      return (
                        <button
                          key={method.key}
                          type="button"
                          onClick={() => setFormState({ ...formState, method: method.key })}
                          className={`k-method${active ? " is-active" : ""}`}
                          aria-pressed={active}
                        >
                          <span className="k-method-ico">{method.icon}</span>
                          <span className="k-method-copy">
                            <strong>{method.label}</strong>
                            <small>{method.desc}</small>
                          </span>
                          <span className="k-method-dot" aria-hidden="true" />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button type="submit" className="k-btn k-btn--primary k-btn--block">
                  <Send />
                  {formState.method === "wa" ? "Kirim via WhatsApp" : "Kirim via Email"}
                </button>
              </form>
            </motion.div>

            {/* Kartu informasi */}
            <div className="k-contact-info">
              <div className="k-card k-card--hover">
                <div className="k-info-head">
                  <span className="k-ico">
                    <Phone size={20} />
                  </span>
                  <h3 className="k-h3">Telepon / WhatsApp</h3>
                </div>
                <ul className="k-info-list">
                  {phones.map((phone) => (
                    <li key={phone}>{phone}</li>
                  ))}
                </ul>
                <a
                  href={`https://wa.me/${phones[0].replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="k-link"
                >
                  Hubungi Sekarang
                  <ArrowUpRight />
                </a>
              </div>

              <div className="k-card k-card--hover">
                <div className="k-info-head">
                  <span className="k-ico">
                    <Mail size={20} />
                  </span>
                  <h3 className="k-h3">Email Resmi</h3>
                </div>
                <ul className="k-info-list">
                  {emails.map((email) => (
                    <li key={email}>{email}</li>
                  ))}
                </ul>
                <a href={`mailto:${emails[0]}`} className="k-link">
                  Kirim Email
                  <ArrowUpRight />
                </a>
              </div>

              <div className="k-card k-card--hover">
                <div className="k-info-head">
                  <span className="k-ico">
                    <MapPin size={20} />
                  </span>
                  <h3 className="k-h3">Lokasi Kantor</h3>
                </div>
                <ul className="k-info-list">
                  <li>Bandung, Jawa Barat</li>
                </ul>
                <a
                  href={cmsData?.contacts?.map_location_url || "#"}
                  target="_blank"
                  rel="noreferrer"
                  className="k-link"
                >
                  Lihat di Maps
                  <ArrowUpRight />
                </a>
              </div>

              {/* Jam operasional: kartu gelap */}
              <div className="k-card--dark k-hours">
                <div className="k-hours-head">
                  <Clock size={18} />
                  <h3>Jam Operasional</h3>
                </div>
                <div className="k-hours-list">
                  {[
                    { day: workingHours[0], time: workingHours[1], open: true },
                    { day: "Sabtu", time: "09:00 - 14:00", open: true },
                    { day: "Minggu", time: "Tutup", open: false },
                  ].map((row) => (
                    <div key={row.day} className="k-hours-row">
                      <span>{row.day}</span>
                      <strong className={row.open ? "" : "is-closed"}>{row.time}</strong>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedChannel("wa");
                    setActiveModal("selection");
                  }}
                  className="k-btn k-btn--primary k-btn--block k-btn--sm"
                >
                  <MessageCircle />
                  Chat WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactModals
        activeModal={activeModal}
        setActiveModal={setActiveModal}
        selectedChannel={selectedChannel}
        setSelectedChannel={setSelectedChannel}
        cmsData={cmsData}
        getWaLink={getWaLink}
        getEmailLink={getEmailLink}
        workingHours={workingHours}
      />
    </div>
  );
}
