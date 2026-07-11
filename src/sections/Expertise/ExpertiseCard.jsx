import {
  Truck,
  FileText,
  BarChart3,
  Handshake,
} from "lucide-react";

import { motion } from "framer-motion";

function ExpertiseCard({ item }) {

  const icons = {
    truck: Truck,
    file: FileText,
    chart: BarChart3,
    users: Handshake,
  };

  const Icon = icons[item.icon];

  return (

    <motion.div
      className="expertise-card"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
    >

      <div className="expertise-left">

        <div className="expertise-icon">

          <Icon size={42} strokeWidth={1.8} />

        </div>

      </div>

      <div className="expertise-right">

        <h3>{item.title}</h3>

        <div className="title-line"></div>

        <p>{item.description}</p>

        <ul>

          {item.skills.map((skill) => (

            <li key={skill}>
              {skill}
            </li>

          ))}

        </ul>

      </div>

    </motion.div>

  );
}

export default ExpertiseCard;