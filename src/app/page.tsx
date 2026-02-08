"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Building2, User, Mail, Phone, Briefcase, Calendar, Sparkles } from "lucide-react";

export default function Home() {
  const [step, setStep] = useState(0);
  const [noCount, setNoCount] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    number: "",
    role: "",
    experience: ""
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isButtonTransparent, setIsButtonTransparent] = useState(false);


  const [isMounted, setIsMounted] = useState(false);
  const [hearts, setHearts] = useState<any[]>([]);

  useEffect(() => {
    setIsMounted(true);
    const generatedHearts = [...Array(12)].map((_, i) => ({
      id: i,
      top: Math.random() * 100 + "%",
      left: Math.random() * 100 + "%",
      duration: 4 + Math.random() * 4,
      delay: Math.random() * 5,
      size: 20 + Math.random() * 40
    }));
    setHearts(generatedHearts);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      // After 1 second, the button color becomes transparent
      setTimeout(() => {
        setIsButtonTransparent(true);
      }, 1000);

      // After 2 seconds, start the loading/processing
      setTimeout(async () => {
        setIsLoading(true);
        // Simulate professional background processing
        await new Promise(resolve => setTimeout(resolve, 2000));
        setIsLoading(false);
        setStep(1);
      }, 2000);
    }
  };


  const yesButtonSize = noCount * 20 + 16; // Start at 16px, grows by 20px each 'No' click

  if (!isMounted) return null;

  return (
    <main className={(step > 0 || isLoading) ? "valentine-theme" : ""} style={{ position: "relative", width: "100%", minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "80px 0 20px 0" }}>
      {/* Corporate Header - Only for Step 0 */}
      {step === 0 && (
        <nav style={{ 
          position: "fixed", 
          top: 0, 
          left: 0, 
          right: 0, 
          padding: "1.2rem 2rem", 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center",
          borderBottom: "1px solid var(--glass-border)",
          background: isLoading ? "transparent" : "var(--card-bg)",
          zIndex: 1000,
          backdropFilter: isLoading ? "none" : "blur(10px)",
          opacity: isLoading ? 0 : 1,
          transition: "all 0.5s ease"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontWeight: "bold", fontSize: "1.2rem", color: isLoading ? "transparent" : "inherit" }}>
            <Building2 size={24} color={isLoading ? "transparent" : "var(--primary)"} />
            <span>Redomey</span>
          </div>
          <div style={{ display: "flex", gap: "2rem", fontSize: "0.9rem", color: isLoading ? "transparent" : "var(--secondary)" }}>
            <span>Careers</span>
            <span>About</span>
            <span>Contact</span>
          </div>
        </nav>
      )}

      {/* Background Hearts - Only for Step 1 & 2 */}
      {step > 0 && !isLoading && hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="floating-heart"
          initial={{ top: heart.top, left: heart.left }}
          animate={{ 
            y: [0, -40, 0],
            opacity: [0.1, 0.3, 0.1],
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay
          }}
        >
          <Heart size={heart.size} fill="currentColor" />
        </motion.div>
      ))}

      <AnimatePresence mode="wait">
        {isLoading && (
          <motion.div
            key="loader"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="glass-card"
            style={{ textAlign: "center", padding: "3rem" }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              style={{ marginBottom: "1.5rem", display: "inline-block" }}
            >
              <Sparkles size={48} color="var(--primary)" />
            </motion.div>
            <h2 style={{ fontSize: "1.2rem", color: "var(--foreground)" }}>Processing Application...</h2>
            <p style={{ fontSize: "0.9rem", color: "var(--secondary)", marginTop: "0.5rem" }}>
              Please wait while we secure your record.
            </p>
          </motion.div>
        )}

        {step === 0 && !isLoading && (
          <motion.div
            key="interview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="glass-card"
          >
            <div style={{ textAlign: "center", marginBottom: "2rem" }}>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: "1rem" }}>
                <Building2 size={64} color="var(--primary)" />
              </div>
              <h1 style={{ fontSize: "2rem", color: "var(--foreground)", fontWeight: "800", marginBottom: "0.5rem" }}>Redomey</h1>
              <p style={{ color: "var(--secondary)", fontWeight: "500" }}>Career Portal • Mohali Hub</p>
              <div style={{ height: "4px", width: "40px", background: "var(--primary)", margin: "1.5rem auto", borderRadius: "2px" }}></div>
              <p style={{ fontSize: "1rem", color: "var(--secondary)" }}>Interview Registration Form</p>
              <p style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>Please fill in your professional details to proceed</p>
            </div>

            <form onSubmit={handleSave}>
              <div className="input-group">
                <label><User size={14} style={{ marginRight: "4px" }} /> Full Name</label>
                <input 
                  type="text" 
                  name="name" 
                  placeholder="Enter your name" 
                  required 
                  value={formData.name}
                  onChange={handleInputChange}
                />
              </div>

              <div className="input-group">
                <label><Mail size={14} style={{ marginRight: "4px" }} /> Email Address</label>
                <input 
                  type="email" 
                  name="email" 
                  placeholder="email@example.com" 
                  required 
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </div>

              <div className="input-group">
                <label><Phone size={14} style={{ marginRight: "4px" }} /> Phone Number</label>
                <input 
                  type="tel" 
                  name="number" 
                  placeholder="+91 00000 00000" 
                  required 
                  value={formData.number}
                  onChange={handleInputChange}
                />
              </div>

              <div className="input-group">
                <label><Briefcase size={14} style={{ marginRight: "4px" }} /> Applied Role</label>
                <select 
                  name="role" 
                  required 
                  value={formData.role}
                  onChange={handleInputChange}
                  style={{ appearance: "none" }}
                >
                  <option value="">Select a role</option>
                  <option value="frontend">Frontend Developer</option>
                  <option value="react-native">React Native Developer</option>
                  <option value="backend">Backend Developer</option>
                  <option value="fullstack">Fullstack Developer</option>
                  <option value="designer">UI/UX Designer</option>
                </select>
              </div>

              <div className="input-group">
                <label><Calendar size={14} style={{ marginRight: "4px" }} /> Years of Experience</label>
                <input 
                  type="number" 
                  name="experience" 
                  placeholder="e.g. 2" 
                  required 
                  value={formData.experience}
                  onChange={handleInputChange}
                />
              </div>

              <button 
                type="submit" 
                className="btn"
                style={{
                  background: isButtonTransparent ? "transparent" : "var(--primary)",
                  border: isButtonTransparent ? "2px solid var(--primary)" : "none",
                  color: isButtonTransparent ? "var(--primary)" : "white",
                  transition: "all 0.5s ease"
                }}
              >
                {isButtonTransparent ? "Processing..." : "Submit Application"}
              </button>

            </form>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div
            key="valentine"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="glass-card"
            style={{ textAlign: "center" }}
          >
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
              }}
              transition={{ repeat: Infinity, duration: 1 }}
              style={{ marginBottom: "1.5rem", display: "inline-block" }}
            >
              <Heart size={80} fill="#ff4d6d" color="#ff4d6d" />
            </motion.div>
            
            <h1 className="valentine-title">Will you be my Valentine?</h1>
            <p style={{ marginBottom: "2rem", fontSize: "1.1rem", color: "#000000", fontWeight: "600" }}>
              Hey {formData.name}, Redomey brought us together, but I want us to be forever.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", alignItems: "center" }}>
              <button 
                className="btn"
                style={{ 
                  fontSize: `${yesButtonSize}px`,
                  padding: `${yesButtonSize / 2}px ${yesButtonSize}px`,
                  width: "auto",
                  minWidth: "120px"
                }}
                onClick={() => setStep(2)}
              >
                Yes
              </button>
              
              {noCount < 10 && (
                <button 
                  onClick={() => setNoCount(noCount + 1)}
                  style={{ 
                    background: "transparent", 
                    border: "none", 
                    color: "var(--secondary)", 
                    cursor: "pointer",
                    textDecoration: "underline",
                    fontSize: "0.9rem",
                    padding: "0.5rem"
                  }}
                >
                  {noCount === 0 ? "No" : 
                   noCount === 1 ? "Are you sure?" :
                   noCount === 2 ? "Really sure?" :
                   noCount === 3 ? "Think again!" :
                   noCount === 4 ? "Last chance!" :
                   noCount === 5 ? "Surely not?" :
                   noCount === 6 ? "You might regret this!" :
                   noCount === 7 ? "Give it another thought!" :
                   noCount === 8 ? "Are you absolutely sure?" :
                   "This could be a mistake!"}
                </button>
              )}
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card success-message"
          >
            <div style={{ marginBottom: "2rem" }}>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1, rotate: [0, 10, -10, 0] }}
                transition={{ duration: 0.5 }}
                style={{ display: "inline-block" }}
              >
                <Sparkles size={80} color="#ffb703" />
              </motion.div>
            </div>
            <h1 className="valentine-title">Yay! ❤️</h1>
            <p style={{ fontSize: "1.4rem", fontWeight: "600", color: "var(--foreground)", marginBottom: "1rem" }}>
              I knew you would choose me!
            </p>
            <p style={{ fontSize: "1.2rem", color: "var(--secondary)" }}>
              Thank you my love.....
            </p>
            <div style={{ marginTop: "2rem" }}>
               <motion.div
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ repeat: Infinity, duration: 0.6 }}
               >
                 <Heart size={40} fill="#ff4d6d" color="#ff4d6d" />
               </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
