import { motion } from "framer-motion";
import { styles } from "../styles";

const SectionWrapper = (Component, id) =>
  function Section() {
    return (
      <motion.section
        id={id}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: "some" }}
        className={`${styles.padding} max-w-7xl mx-auto scroll-mt-16`}
      >
        <Component />
      </motion.section>
    );
  };

export default SectionWrapper;
