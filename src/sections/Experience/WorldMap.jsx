import { motion } from "framer-motion";
import MapSVG from "./WorldMap.svg";

function WorldMap() {
  return (
    <motion.div
      className="world-map-card"
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="map-heading">

        <span>GLOBAL TRADE NETWORK</span>

        <h3>International Logistics Map</h3>

        <p>
          Connecting India, UAE and Saudi Arabia through
          international logistics operations.
        </p>

      </div>

      <div className="map-container">

        <img
          src={MapSVG}
          alt="World Map"
          className="world-svg"
        />

      </div>

    </motion.div>
  );
}

export default WorldMap;