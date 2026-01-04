import { motion } from "framer-motion";

export default function Loader() {
  return (
    <motion.div
      animate={{ scale: [1, 1.1, 1] }}
      transition={{ repeat: Infinity, duration: 1.2 }}
      className="card"
    >
      <h2>✨ Preparing your quiz...</h2>
    </motion.div>
  );
}
