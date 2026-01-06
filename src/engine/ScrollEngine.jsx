import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initScrollEngine(setState, setProgress) {
  ScrollTrigger.create({
    start: 0,
    end: document.body.scrollHeight - window.innerHeight,
    onUpdate: (self) => {
      const p = self.progress;
      setProgress(p);

      if (p < 0.2) setState("intro");
      else if (p < 0.45) setState("discovery");
      else if (p < 0.75) setState("complexity");
      else setState("resolution");
    }
  });
}
