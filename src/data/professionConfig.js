export const professionConfigs = {
  other: {
    name: "Other/General",
    icon: "📋",
    sections: {
      personalInfo: { required: true, priority: 1 },
      education: { required: true, priority: 2 },
      experience: { required: true, priority: 3, label: "Work Experience" },
      skills: {
        required: true,
        priority: 4,
        suggestions: [
          "Communication",
          "Leadership",
          "Problem Solving",
          "Time Management",
          "Teamwork",
          "Project Management",
          "Microsoft Office",
          "Customer Service",
          "Data Analysis",
          "Critical Thinking",
        ],
      },
      projects: { required: false, priority: 5, label: "Projects" },
      certifications: { required: true, priority: 6, label: "Certifications & Achievements" },
      publications: { required: false, priority: 7, label: "Publications" },
    },
  },

  teacher: {
    name: "Teacher/Educator",
    icon: "🎓",
    sections: {
      personalInfo: {
        required: true,
        priority: 1,
        customFields: {
          teachingPhilosophy: {
            type: "textarea",
            label: "Teaching Philosophy",
            placeholder: "Describe your teaching philosophy and approach...",
            required: false,
          },
        },
        defaultSocialMedia: ["linkedin", "twitter", "researchgate"],
      },
      education: { required: true, priority: 2 },
      experience: { required: true, priority: 3, label: "Teaching Experience" },
      certifications: { required: true, priority: 4, label: "Teaching Certifications & Achievements" },
      skills: {
        required: true,
        priority: 5,
        suggestions: [
          "Classroom Management",
          "Curriculum Development",
          "Student Assessment",
          "Educational Technology",
          "Lesson Planning",
          "Parent Communication",
        ],
      },
      publications: { required: true, priority: 6 },
      projects: { required: false, priority: 7, label: "Educational Projects" },
    },
  },

  developer: {
    name: "Software Developer",
    icon: "💻",
    sections: {
      personalInfo: {
        required: true,
        priority: 1,
        defaultSocialMedia: ["linkedin", "github", "twitter", "stackoverflow"],
      },
      experience: { required: true, priority: 2, label: "Work Experience" },
      skills: {
        required: true,
        priority: 3,
        suggestions: [
          "JavaScript",
          "React",
          "Node.js",
          "Python",
          "Java",
          "TypeScript",
          "HTML/CSS",
          "SQL",
          "Git",
          "AWS",
          "Docker",
          "MongoDB",
        ],
      },
      projects: { required: true, priority: 4, label: "Development Projects" },
      education: { required: true, priority: 5 },
      certifications: { required: true, priority: 6, label: "Technical Certifications & Achievements" },
      publications: { required: false, priority: 7 },
    },
  },

  designer: {
    name: "UI/UX Designer",
    icon: "🎨",
    sections: {
      personalInfo: {
        required: true,
        priority: 1,
        customFields: {
          portfolio: {
            type: "url",
            label: "Portfolio Website",
            placeholder: "https://yourportfolio.com",
            required: true,
          },
        },
        defaultSocialMedia: ["linkedin", "behance", "dribbble", "instagram"],
      },
      experience: { required: true, priority: 2, label: "Design Experience" },
      skills: {
        required: true,
        priority: 3,
        suggestions: [
          "Figma",
          "Adobe Creative Suite",
          "Sketch",
          "Prototyping",
          "User Research",
          "Wireframing",
          "Visual Design",
          "Interaction Design",
        ],
      },
      projects: { required: true, priority: 4, label: "Design Projects" },
      education: { required: true, priority: 5 },
      certifications: { required: true, priority: 6, label: "Design Certifications & Achievements" },
      publications: { required: false, priority: 7 },
    },
  },

  marketing: {
    name: "Marketing Professional",
    icon: "📈",
    sections: {
      personalInfo: {
        required: true,
        priority: 1,
        defaultSocialMedia: ["linkedin", "twitter", "instagram", "facebook"],
      },
      experience: { required: true, priority: 2, label: "Marketing Experience" },
      skills: {
        required: true,
        priority: 3,
        suggestions: [
          "Digital Marketing",
          "SEO/SEM",
          "Social Media Marketing",
          "Content Marketing",
          "Email Marketing",
          "Analytics",
          "Brand Management",
          "Campaign Management",
        ],
      },
      education: { required: true, priority: 4 },
      projects: { required: true, priority: 5, label: "Marketing Campaigns" },
      certifications: { required: true, priority: 6, label: "Marketing Certifications & Achievements" },
      publications: { required: false, priority: 7 },
    },
  },

  healthcare: {
    name: "Healthcare Professional",
    icon: "🏥",
    sections: {
      personalInfo: {
        required: true,
        priority: 1,
        customFields: {
          licenseNumber: {
            type: "text",
            label: "License Number",
            placeholder: "Professional license number",
            required: false,
          },
        },
        defaultSocialMedia: ["linkedin"],
      },
      education: { required: true, priority: 2, label: "Medical Education" },
      experience: { required: true, priority: 3, label: "Clinical Experience" },
      certifications: { required: true, priority: 4, label: "Medical Certifications & Achievements" },
      skills: {
        required: true,
        priority: 5,
        suggestions: [
          "Patient Care",
          "Medical Diagnosis",
          "Treatment Planning",
          "Medical Records",
          "Healthcare Technology",
          "Team Collaboration",
        ],
      },
      publications: { required: true, priority: 6, label: "Medical Publications" },
      projects: { required: false, priority: 7, label: "Research Projects" },
    },
  },

  finance: {
    name: "Finance Professional",
    icon: "💰",
    sections: {
      personalInfo: {
        required: true,
        priority: 1,
        defaultSocialMedia: ["linkedin", "twitter"],
      },
      experience: { required: true, priority: 2, label: "Financial Experience" },
      education: { required: true, priority: 3 },
      skills: {
        required: true,
        priority: 4,
        suggestions: [
          "Financial Analysis",
          "Risk Management",
          "Investment Planning",
          "Excel",
          "Financial Modeling",
          "Accounting",
          "Compliance",
          "Portfolio Management",
        ],
      },
      certifications: { required: true, priority: 5, label: "Financial Certifications & Achievements" },
      projects: { required: false, priority: 6, label: "Financial Projects" },
      publications: { required: false, priority: 7 },
    },
  },

  sales: {
    name: "Sales Professional",
    icon: "🤝",
    sections: {
      personalInfo: {
        required: true,
        priority: 1,
        customFields: {
          salesAchievements: {
            type: "textarea",
            label: "Key Sales Achievements",
            placeholder: "Highlight your top sales achievements and metrics...",
            required: false,
          },
        },
        defaultSocialMedia: ["linkedin", "twitter", "facebook"],
      },
      experience: { required: true, priority: 2, label: "Sales Experience" },
      skills: {
        required: true,
        priority: 3,
        suggestions: [
          "Lead Generation",
          "Client Relationship Management",
          "Negotiation",
          "CRM Software",
          "Sales Presentations",
          "Market Research",
          "Cold Calling",
          "Account Management",
        ],
      },
      education: { required: true, priority: 4 },
      projects: { required: false, priority: 5, label: "Sales Campaigns" },
      certifications: { required: true, priority: 6, label: "Sales Certifications & Achievements" },
      publications: { required: false, priority: 7 },
    },
  },

  consultant: {
    name: "Business Consultant",
    icon: "💼",
    sections: {
      personalInfo: {
        required: true,
        priority: 1,
        customFields: {
          consultingAreas: {
            type: "text",
            label: "Areas of Expertise",
            placeholder: "Strategy, Operations, Digital Transformation...",
            required: false,
          },
        },
        defaultSocialMedia: ["linkedin", "twitter"],
      },
      experience: { required: true, priority: 2, label: "Consulting Experience" },
      skills: {
        required: true,
        priority: 3,
        suggestions: [
          "Strategic Planning",
          "Business Analysis",
          "Project Management",
          "Data Analysis",
          "Client Management",
          "Process Improvement",
          "Change Management",
          "Presentation Skills",
        ],
      },
      education: { required: true, priority: 4 },
      projects: { required: true, priority: 5, label: "Consulting Projects" },
      certifications: { required: true, priority: 6, label: "Professional Certifications & Achievements" },
      publications: { required: true, priority: 7, label: "Business Publications" },
    },
  },
}

export const socialMediaOptions = {
  linkedin: { label: "LinkedIn", placeholder: "https://linkedin.com/in/username", icon: "💼" },
  github: { label: "GitHub", placeholder: "https://github.com/username", icon: "🐙" },
  twitter: { label: "Twitter", placeholder: "https://twitter.com/username", icon: "🐦" },
  behance: { label: "Behance", placeholder: "https://behance.net/username", icon: "🎨" },
  dribbble: { label: "Dribbble", placeholder: "https://dribbble.com/username", icon: "🏀" },
  instagram: { label: "Instagram", placeholder: "https://instagram.com/username", icon: "📸" },
  facebook: { label: "Facebook", placeholder: "https://facebook.com/username", icon: "📘" },
  stackoverflow: { label: "Stack Overflow", placeholder: "https://stackoverflow.com/users/username", icon: "📚" },
  researchgate: { label: "ResearchGate", placeholder: "https://researchgate.net/profile/username", icon: "🔬" },
  website: { label: "Personal Website", placeholder: "https://yourwebsite.com", icon: "🌐" },
  youtube: { label: "YouTube", placeholder: "https://youtube.com/@username", icon: "📺" },
  medium: { label: "Medium", placeholder: "https://medium.com/@username", icon: "📝" },
  tiktok: { label: "TikTok", placeholder: "https://tiktok.com/@username", icon: "🎵" },
  discord: { label: "Discord", placeholder: "https://discord.gg/username", icon: "🎮" },
  telegram: { label: "Telegram", placeholder: "https://t.me/username", icon: "✈️" },
}
