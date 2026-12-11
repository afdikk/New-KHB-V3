import React from "react";
import { Link } from "react-router-dom";
import { Calendar, MapPin, Users, ArrowRight, ImageIcon } from "lucide-react";
import "../../styles/design-system.css";

interface EventCardProps {
  item: any;
}

/** Kartu satu kegiatan: gambar, kategori, tanggal, judul, lokasi, kuota. */
export const EventCard: React.FC<EventCardProps> = ({ item }) => {
  return (
    <Link to={`/events/${item.id}`} className="k-card k-card--hover k-event">
      <div className="k-event-media">
        {item.image ? (
          <img src={item.image} alt={item.title} referrerPolicy="no-referrer" loading="lazy" />
        ) : (
          <span className="k-event-noimg" aria-hidden="true">
            <ImageIcon size={24} />
          </span>
        )}
        {item.category ? <span className="k-event-cat">{item.category}</span> : null}
      </div>

      <div className="k-event-body">
        <span className="k-event-date">
          <Calendar size={13} aria-hidden="true" />
          {item.date}
        </span>

        <h3 className="k-event-title">{item.title}</h3>

        <div className="k-event-meta">
          <span>
            <MapPin size={13} aria-hidden="true" />
            <em>{item.location}</em>
          </span>
          <span>
            <Users size={13} aria-hidden="true" />
            <em>{item.attendees}</em>
          </span>
        </div>

        <span className="k-event-go">
          Lihat detail
          <ArrowRight size={14} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
};
