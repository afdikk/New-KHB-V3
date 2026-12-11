import React from "react";
import { Download, Printer, FileText, Video, Image as ImageIcon, CreditCard, Layout, Monitor, Eye } from "lucide-react";
import "../../styles/design-system.css";

interface RepositoryItemProps {
  item: any;
  handleDownload: (e: React.MouseEvent, item: any) => void;
  onPreview: (item: any) => void;
}

/** Kartu satu aset digital di halaman Repository. */
export const RepositoryItem: React.FC<RepositoryItemProps> = ({ item, handleDownload, onPreview }) => {
  const getIcon = (type: string) => {
    switch ((type || "").toLowerCase()) {
      case "template":
        return <Layout size={14} />;
      case "video":
        return <Video size={14} />;
      case "image":
        return <ImageIcon size={14} />;
      case "document":
        return <FileText size={14} />;
      default:
        return <Monitor size={14} />;
    }
  };

  return (
    <div className="k-card k-card--hover k-repo" onClick={() => onPreview(item)}>
      <div className="k-repo-media">
        {item.preview_url ? (
          <img src={item.preview_url} alt={item.title} referrerPolicy="no-referrer" loading="lazy" />
        ) : (
          <span className="k-repo-noimg" aria-hidden="true">
            <FileText size={24} />
          </span>
        )}
        <span className="k-repo-type">
          {getIcon(item.type)}
          {item.type}
        </span>
        {item.is_premium && (
          <span className="k-repo-premium" title="Aset premium">
            <CreditCard size={12} />
          </span>
        )}
        <span className="k-repo-hover" aria-hidden="true">
          <Eye size={15} />
          Preview
        </span>
      </div>

      <div className="k-repo-body">
        <h3>{item.title}</h3>
        <span className="k-repo-cat">{item.category}</span>

        <div className="k-repo-foot">
          <div className="k-repo-stats">
            <span>
              <Download size={12} /> {item.downloads || 0}
            </span>
            <span>
              <Printer size={12} /> {item.prints || 0}
            </span>
          </div>
          <button
            type="button"
            className="k-repo-dl"
            aria-label={`Unduh ${item.title}`}
            onClick={(e) => handleDownload(e, item)}
          >
            <Download size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
