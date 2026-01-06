import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function SectionIntro({ active }) {
  const ref = useRef();

  useEffect(() => {
    if (active) {
      gsap.to(ref.current, { opacity: 1, y: 0, duration: 1 });
    }
  }, [active]);

  return (
    <section ref={ref} className="section intro">
      <h1>Designing Calm Beginnings</h1>
      <p>Scroll becomes intention.</p>
    </section>
  );
}
