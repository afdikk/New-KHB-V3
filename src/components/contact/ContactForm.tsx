import React from "react";
import { motion } from "motion/react";
import { Send, MessageCircle, Mail, User, Tag, PenLine } from "lucide-react";
import "../../styles/sections.css";

interface ContactFormProps {
  formState: {
    name: string;
    subject: string;
    message: string;
    method: "wa" | "email";
  };
  setFormState: (state: any) => void;
  onSubmit: (e: React.FormEvent) => void;
}

/**
 * Formulir kontak.
 *
 * Tiap kolom isian punya ikon di dalamnya dan label kapital kecil di atas.
 * Pemilihan metode kontak dibuat sebagai dua kartu pilihan, bukan tombol polos.
 */
export const ContactForm: React.FC<ContactFormProps> = ({ formState, setFormState, onSubmit }) => {
  const methods = [
    { key: "wa" as const, label: "WhatsApp", desc: "Balas lebih cepat", icon: <MessageCircle size={18} /> },
    { key: "email" as const, label: "Email", desc: "Untuk pesan panjang", icon: <Mail size={18} /> },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45 }}
      className="khb-form-card lg:col-span-2"
    >
      <span className="khb-eyebrow">Formulir Kontak</span>
      <h2 className="khb-form-title">Kirim Pesan</h2>
      <p className="khb-form-sub">
        Isi formulir di bawah — pesan Anda akan diteruskan langsung ke admin KHB.
      </p>

      <form onSubmit={onSubmit} className="khb-form">
        <div className="khb-form-row">
          <label className="khb-field">
            <span className="khb-field-label">Nama Lengkap</span>
            <span className="khb-field-ico" aria-hidden="true">
              <User size={17} />
            </span>
            <input
              type="text"
              required
              placeholder="Masukkan nama Anda"
              className="khb-input"
              value={formState.name}
              onChange={(e) => setFormState({ ...formState, name: e.target.value })}
            />
          </label>

          <label className="khb-field">
            <span className="khb-field-label">Subjek</span>
            <span className="khb-field-ico" aria-hidden="true">
              <Tag size={17} />
            </span>
            <input
              type="text"
              required
              placeholder="Apa yang ingin Anda tanyakan?"
              className="khb-input"
              value={formState.subject}
              onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
            />
          </label>
        </div>

        <label className="khb-field">
          <span className="khb-field-label">Pesan</span>
          <span className="khb-field-ico khb-field-ico--top" aria-hidden="true">
            <PenLine size={17} />
          </span>
          <textarea
            required
            rows={6}
            placeholder="Tuliskan pesan Anda di sini..."
            className="khb-input khb-textarea"
            value={formState.message}
            onChange={(e) => setFormState({ ...formState, message: e.target.value })}
          />
        </label>

        <div>
          <span className="khb-field-label khb-field-label--block">Pilih Metode Kontak</span>
          <div className="khb-methods">
            {methods.map((method) => {
              const active = formState.method === method.key;
              return (
                <button
                  key={method.key}
                  type="button"
                  onClick={() => setFormState({ ...formState, method: method.key })}
                  className={`khb-method${active ? " is-active" : ""}`}
                  aria-pressed={active}
                >
                  <span className="khb-method-ico">{method.icon}</span>
                  <span className="khb-method-copy">
                    <strong>{method.label}</strong>
                    <small>{method.desc}</small>
                  </span>
                  <span className="khb-method-dot" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>

        <motion.button
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.985 }}
          type="submit"
          className="khb-submit"
        >
          <Send size={18} />
          {formState.method === "wa" ? "Kirim via WhatsApp" : "Kirim via Email"}
        </motion.button>
      </form>
    </motion.div>
  );
};
