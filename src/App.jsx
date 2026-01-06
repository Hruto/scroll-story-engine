import { useEffect, useState } from "react";
import { initScrollEngine } from "./engine/ScrollEngine";

import SectionIntro from "./components/SectionIntro";
import SectionDiscovery from "./components/SectionDiscovery";
import SectionComplexity from "./components/SectionComplexity";
import SectionResolution from "./components/SectionResolution";
import ProgressIndicator from "./components/ProgressIndicator";
import DevOverlay from "./components/DevOverlay";

export default function App() {
  const [scrollState, setScrollState] = useState("intro");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    initScrollEngine(setScrollState, setProgress);
  }, []);

  return (
    <>
      <ProgressIndicator progress={progress} />
      <DevOverlay state={scrollState} progress={progress} />

      <SectionIntro active={scrollState === "intro"} />
      <SectionDiscovery active={scrollState === "discovery"} />
      <SectionComplexity active={scrollState === "complexity"} />
      <SectionResolution active={scrollState === "resolution"} />
    </>
  );
}
