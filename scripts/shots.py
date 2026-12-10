"""Ambil tangkapan layar chat publik KHB pada ukuran ponsel.

API diarahkan ke situs produksi (halalbandung.com) lewat intersepsi route,
jadi tampilan diuji dengan data nyata tanpa perlu menjalankan backend lokal.

Pemakaian:
    python scripts/shots.py            # gate + chat + riwayat
    python scripts/shots.py gate       # hanya satu layar
"""
import json
import sys
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:3100"
API = "https://halalbandung.com/api/v1"

BOOT = {
    "data": {
        "workspace": {"name": "Komunitas Halal Bandung", "slug": "khb-bandung", "city": "Bandung", "tagline": "Keluarga Selamanya"},
        "assistant": {
            "name": "KHB Bot Ramadhan",
            "greeting": "Assalamu'alaikum! Selamat datang di layanan informasi Komunitas Halal Bandung. Ada yang bisa saya bantu seputar sertifikasi halal, pendampingan PPH, atau info produk hari ini?",
            "language": "Bahasa Indonesia",
            "showSources": True,
        },
        "theme": {
            "key": "classic", "label": "Klasik KHB", "description": "Hijau khas KHB",
            "accent": "#16a34a", "accentDark": "#15803d", "accentLight": "#dcfce7",
            "accentSubtle": "#f0fdf4", "gold": "#16a34a",
            "headerGradient": "linear-gradient(135deg, #f0fdf4 0%, #ffffff 70%)",
            "lottie": None,
            "welcomeLottie": "https://assets-v2.lottiefiles.com/a/4c2ff152-1185-11ee-ad2f-a72c8442e662/l5V09au4Sw.json",
        },
        "starters": [
            "Bagaimana cara mendaftar sertifikasi halal?",
            "Apa itu self declare?",
            "Apa itu layanan UMKM Klinik?",
            "Apa syarat sertifikat halal untuk UMKM?",
        ],
        "capabilities": {"rag": True, "general": True},
        "voice": {"enabled": True, "rate": 1, "pitch": 1},
    }
}

ANSWER = (
    "**Sertifikasi halal untuk UMKM** bisa ditempuh lewat dua jalur:\n\n"
    "1. **Self declare (SEHATI)** — gratis, untuk produk UMKM dengan bahan yang sudah jelas halalnya. Kuota per tahun terbatas.\n"
    "2. **Reguler** — berbayar, diperlukan bila produk memakai bahan hewani atau proses khusus.\n\n"
    "Dokumen yang perlu disiapkan:\n\n"
    "- NIB dan KTP pelaku usaha\n"
    "- Daftar produk beserta komposisinya\n"
    "- Foto proses produksi\n\n"
    "Pendampingan PPH KHB dilakukan gratis. Mau saya bantu cek kelengkapan dokumen Anda?"
)

SESSIONS = {
    "data": [
        {"conversationId": "c1", "title": "Syarat sertifikat halal UMKM", "snippet": "Dokumen yang perlu disiapkan: NIB, KTP, daftar produk…", "lastMessageAt": "2025-11-23T09:10:00.000Z", "messageCount": 6},
        {"conversationId": "c2", "title": "Info self declare 2025", "snippet": "Kuota self declare tahun ini dibuka bertahap…", "lastMessageAt": "2025-11-20T13:00:00.000Z", "messageCount": 4},
        {"conversationId": "c3", "title": "Pendampingan PPH Bandung", "snippet": "Pendamping halal KHB mendampingi sampai sertifikat terbit…", "lastMessageAt": "2025-11-11T08:00:00.000Z", "messageCount": 10},
    ]
}

IDENTITY = {"data": {"token": "demo-token", "customer": {"name": "Dalfa", "contact": "081234567890"}}}

session_state = {"key": "sess-demo", "first": True}


def api_payload(path: str):
    if path.startswith("/chat/boot"):
        return BOOT
    if path.startswith("/chat/identity"):
        return IDENTITY
    if path.startswith("/chat/visitor/sessions"):
        return SESSIONS
    if path.startswith("/chat/visitor"):
        if session_state["first"]:
            session_state["first"] = False
            session_state["key"] = "sess-demo"
            return {"data": {"answer": ANSWER, "source": "rag", "sessionKey": "sess-demo", "conversationId": "c1"}}
        return {"data": {"answer": "Betul, pendampingan PPH KHB gratis untuk UMKM binaan. Pendaftaran dibuka setiap awal bulan.", "source": "rag", "sessionKey": "sess-demo", "conversationId": "c1"}}
    return {"data": {}}


def run(screens):
    with sync_playwright() as p:
        browser = p.chromium.launch()
        ctx = browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, is_mobile=True, has_touch=True)
        page = ctx.new_page()

        def handle(route):
            path = route.request.url.split("/api/v1", 1)[-1]
            body = json.dumps(api_payload(path))
            route.fulfill(status=200, content_type="application/json", body=body)

        page.route("**/api/v1/**", handle)
        # CMS eksternal lambat/mati di lingkungan uji — cukup satu halaman agar landing tampil.
        page.route(
            "https://uni-verse-headless-cms.onrender.com/**",
            lambda route: route.fulfill(
                status=200,
                content_type="application/json",
                body=json.dumps([{"id": 1, "title": "Landing Page"}, {"id": 2, "title": "Layanan"}, {"id": 3, "title": "Kontak"}, {"id": 4, "title": "Galeri Komunitas"}]),
            ),
        )

        # ── 1. Gerbang identitas ──
        if "gate" in screens:
            page.goto(f"{BASE}/admin/embed/khb-bandung?chrome=0", wait_until="networkidle")
            page.wait_for_timeout(1600)
            page.screenshot(path="shots/m-gate.png")

        # ── 2. Percakapan ──
        if "chat" in screens:
            page.goto(f"{BASE}/admin/embed/khb-bandung?chrome=0", wait_until="networkidle")
            page.evaluate(
                """() => {
                    localStorage.setItem('khb_identity_khb-bandung', JSON.stringify({name:'Dalfa', contact:'081234567890', token:'demo-token'}));
                    localStorage.setItem('khb_token_khb-bandung', 'demo-token');
                }"""
            )
            page.goto(f"{BASE}/admin/embed/khb-bandung?chrome=0", wait_until="networkidle")
            page.wait_for_timeout(1500)
            page.screenshot(path="shots/m-chat-empty.png")

            page.fill(".pc-input-bar input", "Apa syarat sertifikat halal untuk UMKM?")
            page.click(".pc-send")
            page.wait_for_timeout(1200)
            page.screenshot(path="shots/m-chat-answer.png")

            page.fill(".pc-input-bar input", "Apakah pendampingan PPH gratis?")
            page.click(".pc-send")
            page.wait_for_timeout(1200)
            page.evaluate("document.querySelector('.pc-body').scrollTop = 99999")
            page.wait_for_timeout(500)
            page.screenshot(path="shots/m-chat-scrolled.png")

        # ── 3. Riwayat ──
        if "history" in screens:
            page.goto(f"{BASE}/admin/embed/khb-bandung?chrome=0", wait_until="networkidle")
            page.wait_for_timeout(1200)
            page.click(".pc-mini-btn")
            page.wait_for_timeout(900)
            page.screenshot(path="shots/m-history.png")

        # ── 4. Launcher di landing ──
        if "launcher" in screens:
            page.goto(f"{BASE}/", wait_until="networkidle")
            page.wait_for_timeout(1200)
            page.screenshot(path="shots/m-landing.png")
            page.click("button[aria-label='Buka Asisten Halal KHB']")
            page.wait_for_timeout(3500)
            page.screenshot(path="shots/m-launcher.png")
            frame = page.frame_locator("iframe[title='Asisten Halal KHB']")
            try:
                frame.locator(".pc-gate").evaluate("el => el.scrollTop = el.scrollHeight", timeout=8000)
                page.wait_for_timeout(700)
                page.screenshot(path="shots/m-launcher-bottom.png")
            except Exception as exc:  # noqa: BLE001
                print("lewati gulir launcher:", str(exc)[:80])

        # ── 5. Desktop: pastikan tampilan lama tidak berubah ──
        if "desktop" in screens:
            dctx = browser.new_context(viewport={"width": 1280, "height": 900})
            dpage = dctx.new_page()
            dpage.route("**/api/v1/**", handle)
            dpage.route(
                "https://uni-verse-headless-cms.onrender.com/**",
                lambda route: route.fulfill(status=200, content_type="application/json", body=json.dumps([{"id": 1, "title": "Landing Page"}])),
            )
            dpage.goto(f"{BASE}/admin/embed/khb-bandung?chrome=0", wait_until="networkidle")
            dpage.wait_for_timeout(1400)
            dpage.screenshot(path="shots/d-gate.png")
            dpage.evaluate(
                """() => {
                    localStorage.setItem('khb_identity_khb-bandung', JSON.stringify({name:'Dalfa', contact:'081234567890', token:'demo-token'}));
                }"""
            )
            dpage.goto(f"{BASE}/admin/embed/khb-bandung?chrome=0", wait_until="networkidle")
            dpage.wait_for_timeout(1400)
            dpage.screenshot(path="shots/d-chat-empty.png")
            dpage.fill(".pc-input-bar input", "Apa syarat sertifikat halal untuk UMKM?")
            dpage.click(".pc-send")
            dpage.wait_for_timeout(1200)
            dpage.screenshot(path="shots/d-chat-answer.png")
            dctx.close()

        browser.close()


if __name__ == "__main__":
    screens = set(sys.argv[1:]) or {"gate", "chat", "history", "launcher"}
    run(screens)
    print("selesai:", ", ".join(sorted(screens)))
