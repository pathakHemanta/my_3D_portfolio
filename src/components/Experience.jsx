import { motion } from "framer-motion";
import { styles } from "../styles";
import { experiences } from "../constants";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";

function Experience() {
  return (
    <>
      <motion.h2 variants={textVariant()} className={styles.sectionHeadText}>
        Work experience
      </motion.h2>
      <ol className="mt-10 space-y-6 sm:space-y-0">
        {experiences.map(({ title, company_name, date, points }) => (
          <li
            key={company_name}
            className="sm:grid sm:grid-cols-[12rem_1fr] lg:grid-cols-[16rem_1fr]"
          >
            <p className="mb-3 text-sm font-medium text-secondary sm:pt-6">{date}</p>
            <div className="relative border-[#45326d] sm:border-l sm:pl-8 sm:pb-7">
              <span className="absolute -left-2 top-6 hidden h-4 w-4 rounded-full bg-[#915eff] sm:block" />
              <div className="rounded-2xl bg-black-100 p-5 sm:p-7">
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-1 font-medium text-[#bd9cff]">{company_name}</p>
                <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-6 text-[#d2d0e3] marker:text-[#b492ff] sm:text-base">
                  {points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}

export default SectionWrapper(Experience, "work");
