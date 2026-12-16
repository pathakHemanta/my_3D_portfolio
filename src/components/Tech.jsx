import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";

function Tech() {
  return (
    <>
      <h2 className={styles.sectionHeadText}>Technologies</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {technologies.map(({ area, tools }) => (
          <div key={area} className="border-t border-[#915eff] pt-5">
            <h3 className="font-semibold text-lg">{area}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {tools.map((tool) => (
                <li className="rounded-md bg-tertiary px-3 py-2 text-sm text-[#d2d0e3]" key={tool}>
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}

export default SectionWrapper(Tech, "skills");
