import "./Journey.css";
import Container from "../../Container/Container";
import journeyData from "../../data/journeyData";
import TimelineCard from "./TimelineCard";

function Journey() {
  return (
    <section className="journey" id="journey">

      <Container>

        <div className="journey-wrapper">

          <div className="journey-bg-text">
            JOURNEY
          </div>

          <div className="journey-heading">

            <span className="journey-subtitle">
              Career Journey
            </span>

            <h2>
              Every milestone has shaped my professional growth.
            </h2>

          </div>

          <div className="timeline">

            {journeyData.map((item, index) => (

              <TimelineCard
                key={item.id}
                item={item}
                index={index}
              />

            ))}

          </div>

        </div>

      </Container>

    </section>
  );
}

export default Journey;