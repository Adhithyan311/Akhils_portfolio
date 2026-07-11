import { useEffect, useState } from "react";
import { motion, useMotionValue } from "framer-motion";
import { Navigation2 } from "lucide-react";
import "./CustomCursor.css";

function CustomCursor() {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const move = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      if (!visible) {
        setVisible(true);
      }
    };

    const hover = (e) => {
      const target = e.target;

      if (
        target.closest("a") ||
        target.closest("button") ||
        target.closest(".timeline-card") ||
        target.closest(".experience-card") ||
        target.closest(".interactive") ||
        target.closest("input") ||
        target.closest("textarea")
      ) {
        setHovered(true);
      } else {
        setHovered(false);
      }
    };

    const leave = () => setVisible(false);
    const enter = () => setVisible(true);

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", hover);
    document.addEventListener("mouseleave", leave);
    document.addEventListener("mouseenter", enter);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", hover);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseenter", enter);
    };
  }, [mouseX, mouseY, visible]);

  if (!visible) return null;

  return (
    <motion.div
      className={`custom-cursor ${hovered ? "hovered" : ""}`}
      style={{
        x: mouseX,
        y: mouseY,
      }}
    >
      <span className="cursor-glow"></span>

      <Navigation2
        size={12}
        strokeWidth={2.3}
      />
    </motion.div>
  );
}

export default CustomCursor;