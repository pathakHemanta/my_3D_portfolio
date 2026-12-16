export const textVariant = (delay = 0) => ({
  hidden: { y: 18, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.4, delay } },
});
