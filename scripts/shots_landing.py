"""Tangkapan layar landing page KHB pada ukuran ponsel.

CMS eksternal di-mock supaya halaman langsung tampil tanpa menunggu jaringan.

Pemakaian:
    python scripts/shots_landing.py            # navbar tertutup + terbuka
    python scripts/shots_landing.py nav        # hanya navbar
"""
import json
import sys
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:3000"

CMS_PAGES = [
    {"id": 1, "title": "Landing Page", "slug": "landing-page"},
    {"id": 2, "title": "Layanan", "slug": "layanan"},
    {"id": 3, "title": "Kontak", "slug": "kontak"},
    {"id": 4, "title": "Galeri Komunitas", "slug": "galeri-komunitas"},
]

HERO_CONTENT = [
    {
        "type": "hero",
        "data": {
            "headline": "KHB On Clinic: Business Growth",
            "sub_headline": "Akselerasi UMKM Anda melalui konsultasi bisnis mendalam, pendampingan legalitas NIB & PIRT, serta percepatan Sertifikasi Halal yang kredibel.",
            "stats": [{"label": "Sertifikat Halal", "value": "1,200+"}],
        },
    }
]


def install_routes(page):
    def cms(route):
        url = route.request.url
        if "/pages" in url:
            body = CMS_PAGES
        else:
            body = []
        route.fulfill(status=200, content_type="application/json", body=json.dumps(body))

    page.route("https://uni-verse-headless-cms.onrender.com/**", cms)
    # Endpoint chat tidak diperlukan untuk uji navbar; balas kosong agar cepat.
    page.route(
        "**/api/v1/chat/boot**",
        lambda r: r.fulfill(status=200, content_type="application/json", body=json.dumps({"data": {}})),
    )


def run(screens):
    with sync_playwright() as p:
        browser = p.chromium.launch()
        ctx = browser.new_context(
            viewport={"width": 390, "height": 844},
            device_scale_factor=2,
            is_mobile=True,
            has_touch=True,
        )
        page = ctx.new_page()
        install_routes(page)

        page.goto(f"{BASE}/", wait_until="networkidle")
        page.wait_for_timeout(1800)

        if "nav" in screens:
            page.screenshot(path="shots/landing-top.png")

            # Buka menu
            page.click(".khb-burger")
            page.wait_for_timeout(1000)
            page.screenshot(path="shots/landing-menu.png")

            # Tutup lewat tombol Escape
            page.keyboard.press("Escape")
            page.wait_for_timeout(700)

            # Scroll untuk melihat navbar menempel
            page.evaluate("window.scrollTo(0, 700)")
            page.wait_for_timeout(900)
            page.screenshot(path="shots/landing-scrolled.png")

        if "full" in screens:
            page.evaluate("window.scrollTo(0, 0)")
            page.wait_for_timeout(400)
            page.screenshot(path="shots/landing-full.png", full_page=True)

        browser.close()


if __name__ == "__main__":
    screens = set(sys.argv[1:]) or {"nav"}
    run(screens)
    print("selesai:", ", ".join(sorted(screens)))
