import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Clock, ShieldCheck, TrendingUp, Cpu } from "lucide-react";
import Container from "../../Container/Container";
import "./Achievements.css";

function AnimatedCounter({ value, duration = 1.5 }) {
  const [count, setCount] = useState("0");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    const numericPart = parseInt(value.replace(/[^0-9]/g, ""), 10);
    const suffix = value.replace(/[0-9]/g, "");

    if (isNaN(numericPart)) {
      setCount(value);
      return;
    }

    let startTime = null;

    const animateCount = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      
      // Easing: easeOutQuad
      const easedProgress = progress * (2 - progress);
      const currentCount = Math.floor(easedProgress * numericPart);
      
      setCount(currentCount + suffix);

      if (progress < 1) {
        requestAnimationFrame(animateCount);
      } else {
        setCount(value);
      }
    };

    requestAnimationFrame(animateCount);
  }, [isInView, value, duration]);

  return <span ref={ref}>{count}</span>;
}

const achievementsData = [
  {
    id: 1,
    title: "BOE Customs Clearance",
    value: "40%",
    label: "Processing Speedup",
    icon: "clock",
    description: "Successfully reduced Bill of Entry (BOE) customs clearance times through optimized documentation templates.",
  },
  {
    id: 2,
    title: "GCC Compliance Rate",
    value: "100%",
    label: "Audit compliance",
    icon: "shield",
    description: "Maintained a perfect regulatory record on MOFA, FASEH, and Certificate of Conformity (COC) clearances.",
  },
  {
    id: 3,
    title: "Shipment Coordination",
    value: "500+",
    label: "Shipments Managed",
    icon: "trending",
    description: "Directly managed and monitored over 500 cosmetic product shipments from origin factories to regional UAE warehouses.",
  },
  {
    id: 4,
    title: "SAP ERP Efficiency",
    value: "99%",
    label: "Stock Accuracy",
    icon: "cpu",
    description: "Optimized inventory coordination and supply chain visibility using advanced SAP ERP module operations.",
  },
];

function Achievements() {
  const iconMap = {
    clock: Clock,
    shield: ShieldCheck,
    trending: TrendingUp,
    cpu: Cpu,
  };

  return (
    <section className="achievements" id="achievements">
      <Container>
       
        <div className="achievements-header">

    <div className="section-bg-text">
        AWARDS
    </div>

    <span className="achievements-subtitle">
        Milestones & Impact
    </span>

    <h2>
        Key Achievements
    </h2>

    <p>
        Measurable results driving supply chain efficiency,
        regulatory compliance and operational excellence.
    </p>

</div>

        <div className="achievements-grid">
          {achievementsData.map((item, index) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div
                key={item.id}
                className="achievement-card"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{
                  y: -10,
                  borderColor: "rgba(182, 143, 96, 0.35)",
                  boxShadow: "0 25px 50px rgba(0, 0, 0, 0.06), 0 10px 25px rgba(182, 143, 96, 0.08)",
                }}
              >
                <div className="achievement-glow" />
                <div className="achievement-icon-wrapper">
                  <Icon size={26} strokeWidth={1.8} />
                </div>
                <div className="achievement-content">
                  <div className="achievement-value">
                    <AnimatedCounter value={item.value} />
                  </div>
                  <div className="achievement-label">{item.label}</div>
                  <h3 className="achievement-title">{item.title}</h3>
                  <p className="achievement-desc">{item.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default Achievements;
