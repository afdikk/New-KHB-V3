import { useParams, useSearchParams } from 'react-router-dom';
import { PublicChat } from '../components/PublicChat';

/**
 * Halaman embed chatbot (`/admin/embed/:slug`) untuk dipasang lewat iframe.
 *
 * `?chrome=0` dipakai launcher di landing: header milik launcher yang tampil,
 * jadi header di dalam iframe disembunyikan agar tidak dobel.
 * Identitas wajib diisi; riwayat percakapan tersimpan per pengunjung.
 */
export default function EmbedChatPage() {
  const { slug } = useParams();
  const [params] = useSearchParams();
  const store = slug || 'khb-bandung';
  const chrome = params.get('chrome') !== '0';

  return (
    <div className={`embed-page${chrome ? ' with-chrome' : ''}`}>
      <div className="embed-frame">
        {/* chrome=0 dipakai launcher di landing: header milik launcher yang
            tampil, jadi app bar di dalam iframe disembunyikan agar tidak dobel.
            chrome=1 (halaman embed penuh) memakai app bar hijau milik chat. */}
        <PublicChat
          slug={store}
          compact={!chrome}
          showHeader={chrome}
          showHeroMark={chrome}
        />
      </div>
    </div>
  );
}
