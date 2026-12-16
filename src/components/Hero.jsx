import { lazy } from "react";
import { styles } from "../styles";
import InViewMount from "./InViewMount";

const ComputersCanvas = lazy(() => import("./canvas/Computers"));

export default function Hero() {
  return (
    <section className="bg-hero-pattern bg-cover bg-center">
      <div
        className={`${styles.paddingX} mx-auto flex min-h-[92svh] max-w-7xl flex-col justify-center pt-28 sm:pt-32`}
      >
        <div className="border-l-4 border-[#915eff] pl-5 sm:pl-8">
          <h1 className="text-4xl font-black tracking-tight sm:text-6xl lg:text-7xl">
            Hi, I’m <span className="text-[#a47aff]">Hemanta</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#dfd9ff] sm:text-2xl">
            I’m a full-stack software engineer building logistics systems, developer tools and
            websites.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold sm:text-base">
            <a className="rounded-lg bg-[#7041cd] px-5 py-3 hover:bg-[#6136b6]" href="#projects">
              View projects
            </a>
            <a className="py-2 hover:underline" href="/Hemanta-Pathak-Resume.pdf" download>
              Download résumé <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <InViewMount
          className="relative mx-auto aspect-[15/7] w-full max-w-[1050px]"
          eager
          poster="/desktop_pc/poster.webp"
        >
          {(onReady) => <ComputersCanvas onReady={onReady} />}
        </InViewMount>
      </div>
    </section>
  );
}
