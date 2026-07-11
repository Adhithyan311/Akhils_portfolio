import "./Expertise.css";
import Container from "../../Container/Container";

import expertiseData from "../../data/expertiseData";
import ExpertiseCard from "./ExpertiseCard";

function Expertise() {
  return (
    <section className="expertise" id="expertise">

      <Container>

        <div className="expertise-header">

          <span className="expertise-bg">
            EXPERTISE
          </span>

          <span className="expertise-subtitle">
            Expertise
          </span>

          <h2>
            Areas of Excellence
          </h2>

          <p>
            Delivering efficient logistics solutions through operational
            excellence, regulatory compliance, and strategic coordination.
          </p>

        </div>

        <div className="expertise-grid">

          {expertiseData.map((item) => (

            <ExpertiseCard
              key={item.id}
              item={item}
            />

          ))}

        </div>

      </Container>

    </section>
  );
}

export default Expertise;