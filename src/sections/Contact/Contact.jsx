import { useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Mail, Phone, MapPin, Download, Send } from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import Container from "../../Container/Container";
import "./Contact.css";
import emailjs from "@emailjs/browser";
// Custom Magnetic Button Wrapper for Contact Section
function MagneticWrapper({ children }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 120, damping: 15 });
  const springY = useSpring(y, { stiffness: 120, damping: 15 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xVal = e.clientX - rect.left - rect.width / 2;
    const yVal = e.clientY - rect.top - rect.height / 2;
    x.set(xVal * 0.25);
    y.set(yVal * 0.25);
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

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  setFormStatus("sending");

  try {
    await emailjs.send(
      "service_or415xi",
      "template_mccokuq",
      {
        from_name: formData.name,
        from_email: formData.email, 
        subject: formData.subject,
        message: formData.message,
      },
     "UrcmMsuz7LrugqgzC"
    );

    setFormStatus("success");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

    setTimeout(() => {
      setFormStatus(null);
    }, 4000);

  } catch (error) {
    console.error(error);
    setFormStatus("error");
  }
};

  const contactInfo = [
  {
    id: 1,
    icon: Mail,
    label: "Email",
    value: "akhilapsunil@gmail.com",
    link: "mailto:akhilapsunil@gmail.com",
  },
  {
    id: 2,
    icon: Phone,
    label: "Phone",
    value: "+971 544468933",
    link: "tel:+971544468933",
  },
  {
    id: 3,
    icon: MapPin,
    label: "Location",
    value: "Sharjah, United Arab Emirates",
    link: "https://maps.google.com/?q=Sharjah,UAE",
  },
];

  return (
    <section className="contact" id="contact">
      {/* Animated Background Blobs */}
      <div className="contact-bg-glows">
        <motion.div
          className="blob-1"
          animate={{
            x: [0, 80, -40, 0],
            y: [0, -60, 40, 0],
            scale: [1, 1.15, 0.9, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="blob-2"
          animate={{
            x: [0, -90, 50, 0],
            y: [0, 70, -50, 0],
            scale: [1, 0.9, 1.1, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <Container>
        <div className="contact-header">
          <div className="section-bg-text">Contact Me</div>
          <span className="contact-subtitle">Get In Touch</span>
          <h2>Connect With Me</h2>
          <p>
           Open to logistics, supply chain, import–export operations, customs compliance, and international trade opportunities. Feel free to connect for professional collaborations or career opportunities.
          </p>
        </div>

        <div className="contact-wrapper">
          {/* Left Column: Contact details */}
          <motion.div
            className="contact-info-panel"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
           <div className="contact-quote">
    <p>
        "Efficient logistics is not just moving goods —
        it's connecting businesses, markets and people
        across borders."
    </p>

    <span>— Akhila P Sunil</span>
</div>
<div className="contact-divider"></div>
            <div className="info-list">
              {contactInfo.map((info) => {
                const Icon = info.icon;
                return (
                  <a
                    key={info.id}
                    href={info.link}
                    className="info-item"
                    target={info.id === 3 ? "_blank" : "_self"}
                    rel="noopener noreferrer"
                  >
                    <div className="info-icon-box">
                      <Icon size={20} />
                    </div>
                    <div className="info-text">
                      <span className="info-label">{info.label}</span>
                      <span className="info-value">{info.value}</span>
                    </div>
                  </a>
                );
              })}
            </div>

            <div className="contact-socials-title">Professional Networks</div>
           <div className="contact-actions">

    <div className="contact-socials">

        <MagneticWrapper>
            <a
                href="https://tinyurl.com/AkhilaPSunil"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn linkedin"
            >
                <FaLinkedin size={18}/>
            </a>
        </MagneticWrapper>

        <MagneticWrapper>
            <a
                href="https://github.com/akhila-p-sunil"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn github"
            >
                <FaGithub size={18}/>
            </a>
        </MagneticWrapper>

    </div>

    <MagneticWrapper>

        <a
            href="/Akhila_P_Sunil_Resume.pdf"
            download="Akhila_P_Sunil_Resume.pdf"
            className="download-resume-btn"
        >
            <Download size={17}/>
            Resume
        </a>

    </MagneticWrapper>

</div>
          </motion.div>

          {/* Right Column: Contact form */}
          <motion.div
            className="contact-form-panel"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3>Send Message</h3>
            <form onSubmit={handleSubmit} className="message-form">
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="johndoe@example.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="Logistics Opportunity / Inquiry"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Write your message here..."
                  rows="3"
                  required
                ></textarea>
              </div>

              <MagneticWrapper>
                <button
                  type="submit"
                  className="submit-btn"
                  style={{ width: "100%" }}
                  disabled={formStatus === "sending"}
                >
                  {formStatus === "sending" ? (
                    <span>Sending Message...</span>
                  ) : formStatus === "success" ? (
                    <span>Message Sent Successfully!</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={15} />
                    </>
                  )}
                </button>
              </MagneticWrapper>
            </form>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default Contact;
