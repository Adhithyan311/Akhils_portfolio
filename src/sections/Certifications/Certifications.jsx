import { motion } from "framer-motion";
import { Award, ExternalLink, Calendar, Shield } from "lucide-react";
import Container from "../../Container/Container";
import "./Certifications.css";

const certificationsData = [
  {
    id: 1,
    title: "Certified Supply Chain Professional (CSCP)",
    organization: "Professional Development Board",
    year: "2022",
    verifyUrl: "https://www.ascm.org/",
  },
  {
    id: 2,
    title: "Import/Export & Customs Documentation Specialist",
    organization: "Dubai Trade Academy",
    year: "2023",
    verifyUrl: "https://www.dubaitrade.ae/",
  },
  {
    id: 3,
    title: "SAP ERP MM (Materials Management) Specialist",
    organization: "SAP Logistics Academy",
    year: "2024",
    verifyUrl: "https://www.sap.com/",
  },
  {
    id: 4,
    title: "GCC Trade Compliance Professional",
    organization: "Sharjah Customs Authority",
    year: "2025",
    verifyUrl: "https://www.sharjahcustoms.gov.ae/",
  },
];

function Certifications() {
  return (
    <section className="certifications" id="certifications">
      <Container>
        <div className="certifications-header">
          <span className="section-watermark">
    CERTIFICATES
</span>
          <span className="certifications-subtitle">Credentials & Compliance</span>
          <h2>Professional Certifications</h2>
          <p>
            Validated training and official certifications in international trade, customs regulations,
            SAP systems, and supply chain operations.
          </p>
        </div>

        <div className="certifications-grid">
          {certificationsData.map((cert, index) => (
            <motion.div
              key={cert.id}
              className="cert-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{
                y: -8,
                borderColor: "rgba(182, 143, 96, 0.35)",
                boxShadow: "0 25px 50px rgba(0, 0, 0, 0.05), 0 10px 20px rgba(182, 143, 96, 0.06)",
              }}
            >
              <div className="cert-top">
                <div className="cert-badge">
                  <Award size={20} />
                  <span>Verified</span>
                </div>
                <div className="cert-year">
                  <Calendar size={13} />
                  <span>{cert.year}</span>
                </div>
              </div>

              <h3 className="cert-title">{cert.title}</h3>

              <div className="cert-issuer">
                <Shield size={14} className="issuer-icon" />
                <span>{cert.organization}</span>
              </div>

              <div className="cert-divider"></div>

              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cert-verify-btn"
              >
                <span>Verify Credentials</span>
                <ExternalLink size={14} />
              </a>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Certifications;
