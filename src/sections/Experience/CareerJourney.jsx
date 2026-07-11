import CareerJourneyCard from "./CareerJourneyCard";

function CareerJourney({ data }) {
  return (
    <div className="experience-timeline">
      {data.map((item) => (
        <CareerJourneyCard
          key={item.id}
          item={item}
        />
      ))}
    </div>
  );
}

export default CareerJourney;