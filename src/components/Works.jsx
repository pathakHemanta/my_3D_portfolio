import { motion } from "framer-motion";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { textVariant } from "../utils/motion";

function Works() {
  return (
    <>
      <h2 className={styles.sectionHeadText}>Projects</h2>
      <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map(({ name, description, tags, image, demo }) => (
          <motion.article key={name} variants={textVariant()} className="rounded-2xl bg-tertiary">
            <a
              href={demo || image}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col rounded-2xl p-5 transition-transform motion-safe:hover:-translate-y-1"
              aria-label={`${demo ? "Visit website" : "View screenshot"} for ${name} (opens in a new tab)`}
            >
              <img
                src={image}
                alt={`${name} website preview`}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full rounded-xl object-cover object-top"
              />
              <h3 className="mt-5 text-xl font-bold">{name}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-[#d2d0e3]">{description}</p>
              <p className="my-4 text-sm text-secondary">{tags.join(" · ")}</p>
              <span className="font-medium text-[#bc9bff] group-hover:underline">
                {demo ? "Visit website" : "View screenshot"} <span aria-hidden="true">↗</span>
              </span>
            </a>
          </motion.article>
        ))}
      </div>
    </>
  );
}

export default SectionWrapper(Works, "projects");
