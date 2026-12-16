import { motion } from "framer-motion";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";

function About() {
  return (
    <motion.div variants={textVariant()}>
      <h2 className={styles.sectionHeadText}>About me</h2>
      <div className="mt-6 max-w-3xl space-y-4 text-lg leading-8 text-[#d2d0e3]">
        <p>
          At Meyer Distributing, I work on the software behind an order, from calculating freight
          quotes to booking shipments and processing invoices. I also build tools that help our
          developers track tickets and release code.
        </p>
        <p>
          I work primarily with C#, ASP.NET Core, Angular and SQL Server. Alongside that work, I’ve
          built more than 25 websites for clients, including healthcare companies and education
          providers.
        </p>
      </div>
    </motion.div>
  );
}

export default SectionWrapper(About, "about");
