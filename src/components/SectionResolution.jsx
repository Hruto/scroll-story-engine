import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function SectionResolution({ active }) {
  const ref = useRef();

  useEffect(() => {
    if (active) {
      gsap.to(ref.current, {
        opacity: 1,
        duration: 1.4,
        ease: "power2.out"
      });
    }
  }, [active]);

  return (
    <section ref={ref} className="section resolution">
      <h2>Clarity Achieved</h2>
      <p>Designed for confident endings.</p>
    </section>
  );
}
