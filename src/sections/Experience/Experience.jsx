import "./Experience.css";

import Container from "../../Container/Container";

import CareerJourney from "./CareerJourney";

import {
  careerJourney,
} from "../../data/experienceData";

function Experience() {
  return (
    <section className="experience" id="experience">

      <Container>

        <div className="experience-header">
        <span className="section-watermark">
    EXPERIENCE
</span>
          <span className="experience-subtitle">
            PROFESSIONAL EXPERIENCE
          </span>

          <h2>Building Global Supply Chains</h2>

          <p>
            My experience in international logistics, supply chain,
            customs documentation and export operations across the UAE
            and GCC markets.
          </p>

        </div>

        <CareerJourney data={careerJourney} />

      </Container>

    </section>
  );
}

export default Experience;