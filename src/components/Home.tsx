import Hero from "./Hero";
import Workflow from "./Workflow";
import Ecosystem from "./Ecosystem";
import Gallery from "./Gallery";
import CTA from "./CTA";
import "../styles/design-system.css";

/**
 * Beranda KHB.
 *
 * Pembungkus `k-page` memberi latar kanvas dan ruang untuk bilah navigasi
 * tetap, lalu setiap bagian memakai kelas `k-*` dari design system.
 */
export default function Home() {
  return (
    <div className="k-page">
      <Hero />
      <Workflow />
      <Ecosystem />
      <Gallery />
      <CTA />
    </div>
  );
}
