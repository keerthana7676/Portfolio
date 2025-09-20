# KEERTHANA N - AWS/Cloud Portfolio

A premium, modular portfolio website for AWS/Cloud professionals built with React, featuring dark theme with neon green accents, glassmorphism effects, and fully customizable content.

## 🚀 Live Features

- **Modular Design**: Each section can be enabled/disabled independently
- **Dark Theme**: Premium dark aesthetic with neon green (#00FF7F) accents
- **Responsive**: Mobile-first design with smooth animations
- **Glassmorphism**: Subtle backdrop blur effects throughout
- **Interactive**: Smooth scrolling, hover effects, and modal dialogs
- **Accessible**: Semantic HTML with ARIA support

## 📁 Project Structure

```
src/
├── components/
│   ├── sections/          # Individual portfolio sections
│   ├── common/           # Reusable components (Section, Card, Navigation)
│   └── ui/               # Shadcn UI components
├── config/
│   └── siteConfig.js     # ⚙️ MAIN CONFIGURATION FILE
├── data/
│   ├── content.js        # 📝 CONTENT DATA
│   └── mockData.js       # 🔧 Mock API responses (remove when backend ready)
└── hooks/                # React hooks
```

## ⚙️ How to Edit Your Portfolio

### 1. Site Configuration (`/src/config/siteConfig.js`)

**Personal Information:**
```javascript
const siteConfig = {
  name: "YOUR NAME",
  role: "Your Professional Title",  
  tagline: "Your professional tagline",
  location: "Your Location",
  phone: "Your Phone",
  email: "your.email@domain.com",
  linkedin: "linkedin.com/in/your-profile",
  // ... other settings
};
```

**Colors (Neon Green Theme):**
```javascript
colors: {
  primary: "#00FF7F",        // Main neon green
  primaryHover: "#00E66F",   // Hover state
  // Dark theme colors (don't change unless needed)
},
```

**CTA Links:**
```javascript
ctas: {
  resumeDownload: "/resume.pdf",  // Update path to your resume
  resumeText: "Download Resume"
}
```

### 2. Content Data (`/src/data/content.js`)

**Projects:**
```javascript
projects: [
  {
    id: 1,
    title: "Your Project Name",
    shortDescription: "Brief description",
    techStack: ["React", "AWS", "Python"],
    highlights: ["Key feature 1", "Key feature 2"],
    problemStatement: "What problem did you solve?",
    solution: "How did you solve it?",
    impact: "What was the result?",
    // ... more details for modal
  }
]
```

**Skills:**
```javascript
skills: {
  groups: [
    {
      category: "Programming Languages",
      items: [
        { name: "Python", level: "Advanced" },
        { name: "JavaScript", level: "Intermediate" }
      ]
    }
  ]
}
```

**Add/Remove Certifications:**
```javascript
certifications: [
  {
    title: "AWS Certified Solutions Architect",
    issuer: "Amazon Web Services", 
    validTill: "Dec 2025",
    validationNo: "ABC123XYZ",
    status: "Active"
  }
]
```

### 3. Section Control (`/src/config/siteConfig.js`)

**Show/Hide Sections:**
```javascript
export const sectionsConfig = {
  visible: {
    hero: true,
    about: true,
    skills: true,
    certifications: true,
    projects: true,
    education: true,
    contact: true
  }
};
```

**Reorder Sections:**
```javascript
sectionsConfig = {
  order: ["hero", "skills", "projects", "about", "certifications", "education", "contact"]
};
```

## 🎨 Design System

- **Primary Color**: Neon Green (#00FF7F)
- **Font**: Inter (Google Fonts)
- **Border Radius**: 12px (buttons), 16px (cards), 20px (large elements)
- **Glassmorphism**: 12px backdrop blur with subtle opacity
- **Spacing**: Consistent 8px grid system

## 📱 Responsive Design

- **Mobile**: Single column, touch-friendly buttons
- **Tablet**: Adjusted grid layouts
- **Desktop**: Full grid layouts with animations

## 🔧 Development Setup

1. **Install Dependencies:**
   ```bash
   cd frontend && yarn install
   ```

2. **Start Development:**
   ```bash
   yarn start
   ```

3. **Build for Production:**
   ```bash
   yarn build
   ```

## 📋 Quick Customization Checklist

- [ ] Update personal info in `siteConfig.js`
- [ ] Replace placeholder profile image
- [ ] Add your projects to `content.js`
- [ ] Update skills and certifications
- [ ] Upload resume file to `/public/resume.pdf`
- [ ] Test contact form functionality
- [ ] Hide/show sections as needed
- [ ] Customize colors if required

## 🚀 Backend Integration (Next Steps)

Currently using mock data. To integrate with backend:

1. Remove `/src/data/mockData.js`
2. Replace mock API calls in components with real endpoints
3. Implement contact form backend in FastAPI
4. Add resume download endpoint
5. Optional: Add analytics tracking

## 💡 Advanced Customization

**Adding New Sections:**
1. Create component in `/src/components/sections/`
2. Add to `sectionsConfig` in config
3. Import in `Portfolio.jsx`

**Changing Theme:**
1. Update colors in `siteConfig.js`
2. Modify Tailwind variables in `index.css` if needed

**Custom Components:**
- Extend existing components in `/src/components/common/`
- Use consistent design tokens from config

---

**Built with React, Tailwind CSS, and Shadcn UI components.**
