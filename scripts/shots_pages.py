"""Tangkapan layar semua halaman landing pada ukuran ponsel dan desktop.

CMS di-mock agar halaman langsung tampil. Pemakaian:
    python scripts/shots_pages.py          # semua halaman, mobile
    python scripts/shots_pages.py desktop  # versi desktop
"""
import json
import sys
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:3000"

PAGES = [
    {
        "id": 1,
        "title": "Landing Page",
        "slug": "landing-page",
        "content": [
            {"type": "hero", "data": {
                "headline": "KHB On Clinic: Business Growth",
                "sub_headline": "Akselerasi UMKM Anda melalui konsultasi bisnis mendalam, pendampingan legalitas NIB & PIRT, serta percepatan Sertifikasi Halal yang kredibel.",
                "stats": [{"label": "Sertifikat Halal", "value": "1,200+"}],
            }},
            {"type": "features", "data": {"title": "Ekosistem KHB", "subtitle": "Tiga pilar pendampingan", "items": []}},
            {"type": "features", "data": {"title": "Ekosistem KHB", "subtitle": "Tiga pilar pendampingan", "items": []}},
        ],
    },
    {
        "id": 2,
        "title": "Layanan",
        "slug": "layanan",
        "content": [
            {"type": "hero", "data": {
                "headline": "Solusi Terpadu untuk Pertumbuhan Bisnis",
                "sub_headline": "Pendampingan profesional agar UMKM Anda naik kelas, legal, dan terverifikasi halal.",
            }},
        ],
    },
    {"id": 3, "title": "Kontak", "slug": "kontak", "content": []},
    {"id": 4, "title": "Galeri Komunitas", "slug": "galeri-komunitas", "content": []},
]

EVENTS = [
    {"id": 1, "title": "Workshop Sertifikasi Halal untuk UMKM", "category": "Workshop",
     "date": "2025-12-15T09:00:00Z", "location": "Bandung", "image": "", "description": "Pelatihan pendaftaran sertifikasi halal."},
    {"id": 2, "title": "Talkshow Branding Produk Halal", "category": "Talkshow",
     "date": "2025-12-20T13:00:00Z", "location": "Online", "image": "", "description": "Strategi branding produk halal."},
]

TEMPLATES = [
    {"id": 1, "title": "Template Label Halal", "category": "Design", "description": "Contoh label produk halal.", "file_url": "#"},
    {"id": 2, "title": "Panduan NIB UMKM", "category": "Dokumen", "description": "Langkah pengurusan NIB.", "file_url": "#"},
]

GALLERY = [
    {"id": 1, "image_url": "", "title": "Pelatihan UMKM", "category": "Kegiatan", "created_at": "2025-11-01"},
    {"id": 2, "image_url": "", "title": "Sertifikasi Halal", "category": "Kegiatan", "created_at": "2025-11-05"},
]


def routes(page):
    def cms(route):
        url = route.request.url
        if "/pages" in url:
            body = PAGES
        elif "/events" in url:
            body = EVENTS
        elif "/templates" in url:
            body = TEMPLATES
        elif "/gallery" in url:
            body = GALLERY
        else:
            body = []
        route.fulfill(status=200, content_type="application/json", body=json.dumps(body))

    page.route("https://uni-verse-headless-cms.onrender.com/**", cms)
    page.route(
        "**/api/v1/chat/boot**",
        lambda r: r.fulfill(status=200, content_type="application/json", body=json.dumps({"data": {}})),
    )


ROUTES = [
    ("/", "home"),
    ("/layanan", "layanan"),
    ("/events", "events"),
    ("/repository", "repository"),
    ("/galeri", "galeri"),
    ("/kontak", "kontak"),
]


def run(mode):
    with sync_playwright() as p:
        browser = p.chromium.launch()
        if mode == "desktop":
            ctx = browser.new_context(viewport={"width": 1280, "height": 900})
            prefix = "d"
        else:
            ctx = browser.new_context(
                viewport={"width": 390, "height": 844},
                device_scale_factor=2,
                is_mobile=True,
                has_touch=True,
            )
            prefix = "p"

        page = ctx.new_page()
        routes(page)

        for path, name in ROUTES:
            page.goto(f"{BASE}{path}", wait_until="networkidle")
            page.wait_for_timeout(1700)
            page.screenshot(path=f"shots/{prefix}-page-{name}.png")
            print(f"{prefix}-page-{name}.png")

        browser.close()


if __name__ == "__main__":
    run(sys.argv[1] if len(sys.argv) > 1 else "mobile")
