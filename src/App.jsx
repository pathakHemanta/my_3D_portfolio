import { lazy } from "react";
import { MotionConfig } from "framer-motion";

import { About, Contact, Experience, Hero, Navbar, Tech, Works } from "./components";
import InViewMount from "./components/InViewMount";

const StarsCanvas = lazy(() => import("./components/canvas/Stars"));

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main id="top">
        <Hero />
        <About />
        <Experience />
        <Tech />
        <Works />
        <div className="relative isolate">
          <Contact />
          <InViewMount className="pointer-events-none absolute inset-0 -z-10">
            {() => <StarsCanvas />}
          </InViewMount>
        </div>
      </main>
      <footer className="px-6 py-8 text-center text-sm text-secondary">
        3D models under CC BY 4.0 ·{" "}
        <a href="/desktop_pc/license.txt">Gaming Desktop PC by Yolala1232</a> ·{" "}
        <a href="/planet/license.txt">Stylized planet by cmzw</a>
      </footer>
    </MotionConfig>
  );
}
