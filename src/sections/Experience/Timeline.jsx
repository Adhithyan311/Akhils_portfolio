import { motion } from "framer-motion";
import TimelineCard from "./TimelineCard";

const timelineData = [
  {
    id: 1,
    year: "2025",
    role: "Logistics Executive",
    company: "Lorigine Cosmetic Industry",
    location: "Sharjah, UAE",
    side: "left",
  },

  {
    id: 2,
    year: "2024",
    role: "Sales Coordinator",
    company: "Aris Cosmetics - Winner Manufacturing",
    location: "Dubai, UAE",
    side: "right",
  },

  {
    id: 3,
    year: "2023",
    role: "Business Development Executive",
    company: "Biodimension",
    location: "Bangalore, India",
    side: "left",
  },
];

function Timeline() {
  return (
    <div className="timeline">

      <div className="timeline-line"></div>

      {timelineData.map((item, index) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: index * 0.15,
          }}
          viewport={{ once: true }}
        >
          <TimelineCard item={item} />
        </motion.div>
      ))}

    </div>
  );
}

export default Timeline;