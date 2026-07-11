import { motion } from "framer-motion";
import {
  Briefcase,
  Building2,
  CalendarDays,
  MapPin,
  CheckCircle2,
} from "lucide-react";

function CurrentExperience({ item }) {
  return (
    <motion.div
      className="current-experience"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      {/* Left */}

      <div className="current-left">
        <div className="current-icon">
          <Briefcase size={40} />
        </div>
      </div>

      {/* Right */}

      <div className="current-right">

        <div className="current-top">

          <div className="current-duration">
            <CalendarDays size={16} />
            <span>{item.duration}</span>
          </div>

          <div className="current-type">
            {item.type}
          </div>

        </div>

        <h3>{item.role}</h3>

        <div className="current-company">
          <Building2 size={18} />
          <span>{item.company}</span>
        </div>

        <div className="current-location">
          <MapPin size={18} />
          <span>{item.location}</span>
        </div>

        <div className="current-divider"></div>

        <p>{item.description}</p>

        <div className="current-tags">

          {item.highlights.map((skill) => (
            <span key={skill}>
              <CheckCircle2 size={14} />
              {skill}
            </span>
          ))}

        </div>

      </div>
    </motion.div>
  );
}

export default CurrentExperience;