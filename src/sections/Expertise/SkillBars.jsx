import { motion } from "framer-motion";

function SkillBars({ active }) {
  return (

    <div className="skills-panel">

      <motion.h3
        key={active.id}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {active.title}
      </motion.h3>

      {active.skills.map((skill) => (

        <div
          className="skill"
          key={skill.name}
        >

          <div className="skill-info">

            <span>{skill.name}</span>

            <span>{skill.level}%</span>

          </div>

          <div className="skill-track">

            <motion.div
              className="skill-fill"
              initial={{ width: 0 }}
              animate={{
                width: `${skill.level}%`,
              }}
              transition={{
                duration: 1,
              }}
            />

          </div>

        </div>

      ))}

    </div>

  );
}

export default SkillBars;