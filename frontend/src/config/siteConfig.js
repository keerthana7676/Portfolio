// Site Configuration - Central place to edit all portfolio settings
export const siteConfig = {
  // Personal Information
  name: "KEERTHANA N",
  role: "Cloud & Full-Stack Developer | AWS Certified",
  tagline: "Designs and builds scalable apps and cloud solutions; passionate about innovation and problem-solving",
  location: "Bangalore, Karnataka-560097, India",
  phone: "+91 7676411616",
  email: "keerthanan7616@gmail.com",
  linkedin: "linkedin.com/in/keerthana-n-7a084b214",
  
  // Theme Colors
  colors: {
    primary: "#00FF7F", // Neon green
    primaryHover: "#00E66F",
    background: "#0A0A0B",
    backgroundSecondary: "#1A1A1B",
    backgroundTertiary: "#2A2A2B",
    text: "#FFFFFF",
    textSecondary: "#B3B3B3",
    textMuted: "#666666",
    border: "#333333",
    glass: "rgba(255, 255, 255, 0.05)"
  },
  
  // CTAs and Links
  ctas: {
    resumeDownload: "/resume.pdf", // Update this path when resume is uploaded
    resumeText: "Download Resume"
  },
  
  // Navigation
  navigation: [
    { id: "hero", label: "Home", href: "#hero" },
    { id: "about", label: "About", href: "#about" },
    { id: "skills", label: "Skills", href: "#skills" },
    { id: "certifications", label: "Certifications", href: "#certifications" },
    { id: "projects", label: "Projects", href: "#projects" },
    { id: "education", label: "Education", href: "#education" },
    { id: "contact", label: "Contact", href: "#contact" }
  ]
};

// Section Visibility - Toggle sections on/off
export const sectionsConfig = {
  visible: {
    hero: true,
    about: true,
    skills: true,
    certifications: true,
    projects: true,
    education: true,
    contact: true
  },
  
  // Section Order - Reorder sections by changing this array
  order: ["hero", "about", "skills", "certifications", "projects", "education", "contact"]
};