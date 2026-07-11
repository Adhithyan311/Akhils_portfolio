import { motion } from "framer-motion";
import "./Button.css";

function Button({
  text,
  href = "#",
  variant = "primary",
}) {
  return (
    <motion.a
      href={href}
      className={`btn ${variant}`}
      whileHover={{
        y: -4,
        scale: 1.02,
      }}
      whileTap={{
        scale: 0.98,
      }}
      transition={{
        duration: 0.25,
      }}
    >
      <span>{text}</span>
    </motion.a>
  );
}

export default Button;