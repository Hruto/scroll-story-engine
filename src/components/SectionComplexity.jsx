import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function SectionComplexity({ active }) {
  const ref = useRef();

  useEffect(() => {
    if (active) {
      gsap.to(ref.current, {
        scale: 0.95,
        duration: 1.2,
        ease: "power3.out"
      });
    }
  }, [active]);

  return (
    <section ref={ref} className="section complexity">
      <h2>Handling Complexity</h2>
      <p>Density increases. Motion slows.</p>
    </section>
  );
}
