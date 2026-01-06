import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function SectionDiscovery({ active }) {
  const ref = useRef();

  useEffect(() => {
    if (active) {
      gsap.fromTo(
        ref.current.children,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.2 }
      );
    }
  }, [active]);

  return (
    <section ref={ref} className="section discovery">
      <h2>Discover the Product</h2>
      <p>Information unfolds as you move.</p>
    </section>
  );
}
