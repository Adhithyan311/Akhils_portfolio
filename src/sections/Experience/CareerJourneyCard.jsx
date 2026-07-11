import { motion } from "framer-motion";
import {
  Calendar,
  MapPin,
  Building2,
} from "lucide-react";

function CareerJourneyCard({ item }) {
  return (
    <motion.div
    className="experience-card"
    initial={{
        opacity:0,
        y:80,
        scale:.95
    }}
    whileInView={{
        opacity:1,
        y:0,
        scale:1
    }}
    viewport={{once:true}}
    transition={{
        duration:.8,
        ease:[0.22,1,0.36,1]
    }}
>
      <div className="experience-dot"></div>

      <div className="experience-content">

        <div className="experience-top">

          <span className="experience-year">
            {item.year}
          </span>

          <span className="experience-duration">
            <Calendar size={16} />
            {item.duration}
          </span>

        </div>

        <h3>{item.role}</h3>

        <div className="experience-company">
          <Building2 size={18} />
          {item.company}
        </div>

        <div className="experience-location">
          <MapPin size={18} />
          {item.location}
        </div>

        <p>
          {item.description}
        </p>

        <div className="experience-skills">
          {item.highlights.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>

      </div>
    </motion.div>
  );
}

export default CareerJourneyCard;