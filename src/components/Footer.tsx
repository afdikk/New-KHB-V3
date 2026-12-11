import { Phone, Clock, MapPin, Instagram, Facebook, Youtube, Twitter, Globe, Linkedin, Github, Mail, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { cmsService } from "../services/api";
import "../styles/design-system.css";

const getSocialIcon = (platform: string) => {
  const p = platform.toLowerCase();
  if (p.includes("instagram")) return <Instagram size={17} />;
  if (p.includes("facebook")) return <Facebook size={17} />;
  if (p.includes("youtube")) return <Youtube size={17} />;
  if (p.includes("twitter") || p.includes("x")) return <Twitter size={17} />;
  if (p.includes("linkedin")) return <Linkedin size={17} />;
  if (p.includes("github")) return <Github size={17} />;
  return <Globe size={17} />;
};

const formatWorkingHours = (hours: string) => {
  if (!hours) return "Senin - Jumat: 08:00 - 17:00 WIB";
  return hours.replace("_", ": ") + (hours.toLowerCase().includes("wib") ? "" : " WIB");
};

/**
 * Kaki halaman pengguna KHB.
 *
 * Blok penutup gelap dengan kartu ajakan di atasnya, lalu empat kolom
 * informasi: merek, navigasi, kontak, dan lokasi.
 */
export default function Footer() {
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Layanan", href: "/layanan" },
    { name: "Events", href: "/events" },
    { name: "Gallery", href: "/galeri" },
    { name: "Contact Us", href: "/kontak" },
  ];

  const [cmsContacts, setCmsContacts] = useState<any>(null);
  const [settings, setSettings] = useState<any>(null);

  useEffect(() => {
    const loadCms = async () => {
      try {
        const pages = await cmsService.getPages();
        const contactPage = pages.find((p: any) => p.slug === "kontak");
        if (contactPage) {
          const contactsBlock = contactPage.content.find((c: any) => c.type === "contacts");
          setCmsContacts(contactsBlock?.data);
        }
      } catch (error) {
        console.error("Footer CMS fetch error:", error);
      }

      try {
        const settingsData = await cmsService.getSettings();
        if (settingsData) setSettings(settingsData);
      } catch (error) {
        console.error("Footer settings fetch error:", error);
      }
    };
    loadCms();
  }, []);

  const defaultPhones = ["+62 812-3456-7890", "+62 898-7654-3210"];
  const phonesToRender = cmsContacts?.phone_numbers?.length ? cmsContacts.phone_numbers : defaultPhones;

  const defaultEmails = ["komunitashalalbandung@gmail.com"];
  const emailsToRender = cmsContacts?.emails?.length ? cmsContacts.emails : defaultEmails;

  const activeSocialLinks =
    settings?.social_links?.length > 0
      ? settings.social_links
      : cmsContacts?.social_links?.length > 0
        ? cmsContacts.social_links
        : [];

  return (
    <footer className="k-footer">
      <div className="k-wrap">
        {/* Kartu ajakan penutup */}
        <div className="k-footer-cta">
          <div>
            <span className="k-eyebrow k-eyebrow--light">
              <i aria-hidden="true" /> Gabung Sekarang
            </span>
            <h2 className="k-footer-cta-title">Siap naik kelas bersama KHB?</h2>
            <p className="k-footer-cta-sub">
              Pendampingan halal, legalitas, dan jaringan UMKM Bandung — dalam satu komunitas.
            </p>
          </div>
          <div className="k-footer-cta-actions">
            <Link to="/join-community" className="k-btn k-btn--primary">
              Join Community
              <ArrowUpRight />
            </Link>
            <Link to="/kontak" className="k-btn k-btn--glass">
              Hubungi Admin
            </Link>
          </div>
        </div>

        {/* Empat kolom informasi */}
        <div className="k-footer-grid">
          {/* Merek */}
          <div className="k-footer-brand">
            <Link to="/" className="k-footer-logo">
              <img src={settings?.logo_url || "/logo-k.png"} alt="KHB Bandung" referrerPolicy="no-referrer" />
              <span>
                <strong>KHB</strong>
                <small>Komunitas Halal Bandung</small>
              </span>
            </Link>
            <p>
              {settings?.tagline ||
                "Komunitas Halal Bandung (KHB) berkomitmen mengakselerasi pertumbuhan UMKM melalui ekosistem ekonomi halal yang terintegrasi dan profesional."}
            </p>
            {activeSocialLinks.length > 0 && (
              <div className="k-footer-social">
                {activeSocialLinks.map((link: any, index: number) => (
                  <a
                    key={index}
                    href={link.url || link.href || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={link.platform || link.name || "social"}
                    aria-label={link.platform || link.name || "social"}
                  >
                    {getSocialIcon(link.platform || link.name || link.label || link.type || "social")}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Navigasi */}
          <nav className="k-footer-col" aria-label="Navigasi footer">
            <h3>Navigasi</h3>
            <ul>
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.href}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Kontak */}
          <div className="k-footer-col">
            <h3>Hubungi Kami</h3>
            <ul className="k-footer-contact">
              {phonesToRender.map((phone: string, idx: number) => (
                <li key={`p-${idx}`}>
                  <span className="k-footer-ico">
                    <Phone size={15} />
                  </span>
                  <span>
                    <small>WhatsApp Admin {idx + 1}</small>
                    <a href={`https://wa.me/${phone.replace(/[^0-9]/g, "")}`}>{phone}</a>
                  </span>
                </li>
              ))}
              {emailsToRender.map((email: string, idx: number) => (
                <li key={`e-${idx}`}>
                  <span className="k-footer-ico">
                    <Mail size={15} />
                  </span>
                  <span>
                    <small>Email</small>
                    <a href={`mailto:${email}`}>{email}</a>
                  </span>
                </li>
              ))}
              <li>
                <span className="k-footer-ico">
                  <Clock size={15} />
                </span>
                <span>
                  <small>Jam Layanan</small>
                  <strong>{formatWorkingHours(cmsContacts?.working_hours)}</strong>
                </span>
              </li>
            </ul>
          </div>

          {/* Lokasi */}
          <div className="k-footer-col">
            <h3>Lokasi Kami</h3>
            <div className="k-footer-map">
              <iframe
                title="Lokasi KHB"
                src={(() => {
                  const url = cmsContacts?.map_location_url;
                  if (!url) {
                    return "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126748.56347862248!2d107.5731164!3d-6.9034443!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e6398252477f%3A0x146a9440548d56a2!2sBandung%2C%20Bandung%20City%2C%20West%20Java!5e0!3m2!1sen!2sid!4v1713212345678!5m2!1sen!2sid";
                  }
                  if (url.includes("embed")) return url;
                  let query = "Griya Permata Asri Bandung";
                  if (url.includes("place/")) {
                    const parts = url.split("place/")[1].split("/");
                    query = decodeURIComponent(parts[0].replace(/\+/g, " "));
                  }
                  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
                })()}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <span className="k-footer-map-pin">
                <MapPin size={14} /> Bandung, Jawa Barat
              </span>
            </div>
          </div>
        </div>

        <div className="k-footer-bottom">
          <p>© {new Date().getFullYear()} Komunitas Halal Bandung (KHB). Seluruh hak dilindungi.</p>
          <div>
            <Link to="/syarat">Syarat</Link>
            <Link to="/privasi">Privasi</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
