import "./Hero.css";
import {
  motion,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import heroData from "../../data/heroData";
import Container from "../../Container/Container";
import Button from "../../components/Button/Button";

// Custom Magnetic Button Wrapper
function MagneticWrapper({ children }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 120, damping: 15 });
  const springY = useSpring(y, { stiffness: 120, damping: 15 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xVal = e.clientX - rect.left - rect.width / 2;
    const yVal = e.clientY - rect.top - rect.height / 2;
    // pull up to 12px
    x.set(xVal * 0.3);
    y.set(yVal * 0.3);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
    >
      {children}
    </motion.div>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

// Background Particle Config
const particles = Array.from({ length: 15 }).map((_, i) => ({
  id: i,
  size: Math.random() * 6 + 3,
  x: Math.random() * 100,
  y: Math.random() * 100,
  duration: Math.random() * 15 + 15,
  delay: Math.random() * 4,
}));

function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef(null);

  // Spotlight Mouse Tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 100, damping: 16 });
  const smoothY = useSpring(mouseY, { stiffness: 100, damping: 16 });

  // 3D Card Tilt Mouse Tracking
  const cardX = useMotionValue(0);
  const cardY = useMotionValue(0);
  const cardSpringX = useSpring(cardX, { stiffness: 100, damping: 18 });
  const cardSpringY = useSpring(cardY, { stiffness: 100, damping: 18 });
  const rotateX = useTransform(cardSpringY, [-180, 180], [10, -10]);
  const rotateY = useTransform(cardSpringX, [-180, 180], [-10, 10]);

  const handleMouseMove = (e) => {
    if (shouldReduceMotion) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 80;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 80;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleCardMouseMove = (e) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xVal = e.clientX - rect.left - rect.width / 2;
    const yVal = e.clientY - rect.top - rect.height / 2;
    cardX.set(xVal);
    cardY.set(yVal);
  };

  const handleCardMouseLeave = () => {
    cardX.set(0);
    cardY.set(0);
  };

  // Title Animations (Blur and Mask reveal)
  const titleWords = ["Akhila", "P Sunil"];

  return (
    <section
      className="hero"
      id="home"
      ref={heroRef}
      onMouseMove={handleMouseMove}
    >
      {/* Cinematic Spotlight Backdrop */}
      <motion.div
        className="hero-spotlight"
        style={{
          x: smoothX,
          y: smoothY,
        }}
      />

      {/* Floating Sparkle Particles */}
      <div className="hero-particles">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="hero-particle"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.x}%`,
              top: `${p.y}%`,
            }}
            animate={{
              y: [0, -70, 0],
              opacity: [0.15, 0.45, 0.15],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <Container>
        <div className="hero-wrapper">
          {/* LEFT */}
          <div className="hero-content">
            <motion.span
              className="hero-badge"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.15}
            >
              {heroData.badge}
            </motion.span>

            <motion.h1
              className="hero-title"
              initial="hidden"
              animate="visible"
              variants={{
                visible: { transition: { staggerChildren: 0.1 } },
              }}
            >
              {titleWords.map((word, idx) => (
                <motion.span
                  key={idx}
                  className="hero-title-word"
                  variants={{
                    hidden: { opacity: 0, y: 35, filter: "blur(12px)" },
                    visible: {
                      opacity: 1,
                      y: 0,
                      filter: "blur(0px)",
                      transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
                    },
                  }}
                >
                  {word}
                </motion.span>
              ))}
            </motion.h1>

            <motion.h2
              className="hero-role"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.4}
            >
              {heroData.role}
            </motion.h2>

            <motion.h3
              className="hero-profession"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.5}
            >
              {heroData.profession}
            </motion.h3>

            <motion.p
              className="hero-description"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.6}
            >
              {heroData.description}
            </motion.p>

            <motion.div
              className="hero-buttons"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.7}
            >
              

              <MagneticWrapper>
                <Button
                  text={heroData.buttons.secondary.text}
                  href={heroData.buttons.secondary.link}
                  variant="secondary"
                />
              </MagneticWrapper>
            </motion.div>

            <motion.div
              className="hero-stats"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.8}
            >
              {heroData.stats.map((item) => (
                <div key={item.id} className="stat-card">
                  <h2>{item.value}</h2>
                  <p>{item.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT */}
          <div className="hero-image">
            <motion.div
              className="portrait-wrapper"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              style={shouldReduceMotion ? {} : { rotateX, rotateY, transformStyle: "preserve-3d", perspective: 1000 }}
            >
              {/* Outer floating glow */}
              <div className="portrait-glow" />

              <motion.div
                className="portrait-card"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src="/profile.png"
                  alt="Portrait of Akhila P Sunil"
                  loading="eager"
                  decoding="async"
                  draggable="false"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </Container>

      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
      >
        <span className="mouse">
          <motion.span
            className="wheel"
            animate={{
              y: [0, 12, 0],
              opacity: [1, 0.4, 1],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </span>
        <p>Scroll</p>
      </motion.div>
    </section>
  );
}

export default Hero;

