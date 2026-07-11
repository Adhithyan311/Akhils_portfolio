import { motion } from "framer-motion";

function TimelineCard({ item, index }) {
  return (
    <motion.div
      className={`timeline-item ${index % 2 === 0 ? "left" : "right"}`}
      initial={{
        opacity: 0,
        x: index % 2 === 0 ? -60 : 60,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: 0.8,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="timeline-dot"></div>

      <div className="timeline-card">
        <span className="timeline-year">{item.year}</span>

        <h3>{item.title}</h3>

        <h4>{item.company}</h4>

        <p>{item.description}</p>
      </div>
    </motion.div>
  );
}

export default TimelineCard;