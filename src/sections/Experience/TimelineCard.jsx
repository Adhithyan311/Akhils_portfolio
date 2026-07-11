import { MapPin } from "lucide-react";

function TimelineCard({ item }) {
  return (
    <div className={`timeline-row ${item.side}`}>

      <div className="timeline-content">

        <span className="timeline-year">
          {item.year}
        </span>

        <h3>{item.role}</h3>

        <h4>{item.company}</h4>

        <div className="timeline-location">
          <MapPin size={16} />
          <span>{item.location}</span>
        </div>

      </div>

      <div className="timeline-dot"></div>

    </div>
  );
}

export default TimelineCard;