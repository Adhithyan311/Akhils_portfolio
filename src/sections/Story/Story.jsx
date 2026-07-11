import "./Story.css";
import { motion } from "framer-motion";
import Container from "../../Container/Container";
import storyData from "../../data/storyData";

function Story() {
  return (
    <section className="story" id="story">
      <Container>

        <div className="story-wrapper">

          {/* Background Text */}
          <div className="story-bg-text">
            STORY
          </div>

          {/* Story Content */}
          <motion.div
            className="story-content"
            initial={{
              opacity: 0,
              y: 50,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.35,
            }}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
          >

            <span className="story-subtitle">
              {storyData.title}
            </span>

            <h2 className="story-heading">
              {storyData.heading}
            </h2>

            <motion.div
              className="story-line"
              initial={{ width: 0 }}
              whileInView={{ width: 90 }}
              viewport={{ once: true }}
              transition={{
                duration: 1,
                delay: 0.4,
              }}
            />

            <div className="story-paragraphs">
              {storyData.description.split(". ").map((sentence, idx, arr) => {
                if (!sentence.trim()) return null;
                const text = sentence.trim() + (idx < arr.length - 1 ? "." : "");
                return (
                  <motion.p
                    key={idx}
                    className="story-description-sentence"
                    initial={{ opacity: 0, y: 15, filter: "blur(6px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    viewport={{ once: true, amount: 0.8 }}
                    transition={{ duration: 0.7, delay: 0.2 + idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {text}
                  </motion.p>
                );
              })}
            </div>

          </motion.div>

          {/* Story Cards */}
          <div className="story-cards">

            {storyData.cards.map((card, idx) => (

              <motion.div
                key={card.id}
                className="story-card"
                initial={{
                  opacity: 0,
                  y: 50,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.25,
                }}
                transition={{
                  duration: 0.8,
                  delay: idx * 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                  boxShadow: "0 20px 40px rgba(0, 0, 0, 0.04), 0 10px 20px rgba(182, 143, 96, 0.08)",
                  borderColor: "rgba(182, 143, 96, 0.3)"
                }}
              >

                <h3>{card.title}</h3>

                <p>{card.description}</p>

              </motion.div>

            ))}

          </div>

        </div>

      </Container>
    </section>
  );
}

export default Story;