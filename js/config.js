/**
 * ==============================================================================
 * PORTFOLIO CONFIGURATION - NILESH PARDHI
 * ==============================================================================
 * Central configuration file for personal details, social links, project URLs,
 * certification links, document paths, and contact form settings.
 */

const PORTFOLIO_CONFIG = {
  personal: {
    fullName: "Nilesh Pardhi",
    shortName: "Nilesh",
    monogram: "NP",
    professionalTitle: "Aspiring Data Analyst | AIML Enthusiast",
    availabilityBadge: "Open to Data Analyst Internships & Entry-Level Roles",
    phone: "+91 9370971691",
    photoPath: "assets/nilesh-profile.png",
    resumePath: "assets/resume.pdf",
    resumeFileName: "Nilesh_Pardhi_Data_Analyst_Resume.pdf"
  },

  education: [
    {
      degree: "Bachelor of Technology (B.Tech) — Artificial Intelligence & Machine Learning",
      institution: "Guru Nanak Institute of Technology, Nagpur",
      status: "Third Year • Expected Graduation: 2028",
      scoreLabel: "CGPA",
      scoreValue: "7.5"
    },
    {
      degree: "Diploma in Computer Technology",
      institution: "Government Polytechnic Sakoli",
      status: "Completed",
      scoreLabel: "Percentage",
      scoreValue: "78.68%"
    }
  ],

  certifications: {
    excelAi: {
      title: "Microsoft Excel with A.I Masterclass",
      issuer: "SkillCourse",
      trainer: "Satish Dhawale",
      date: "11 October 2026",
      certificateId: "SC-04ACA657E2",
      imagePath: "assets/certificates/cert-excel-ai-skillcourse.jpg",
      certificateUrl: ""
    },
    powerBi: {
      title: "30 Days Power BI Micro Course",
      issuer: "SkillCourse",
      trainer: "Satish Dhawale",
      date: "07 October 2026",
      certificateId: "SC-C3P6VLQKAP",
      imagePath: "assets/certificates/cert-powerbi-skillcourse.jpg",
      certificateUrl: ""
    },
    genAiAnalyst: {
      title: "Data Analytics with Generative AI",
      issuer: "Simplilearn | SkillUP",
      date: "13 October 2025",
      certificateId: "9164820",
      imagePath: "assets/certificates/cert-genai-simplilearn.jpg",
      certificateUrl: ""
    },
    codsoftInternship: {
      title: "Data Analytics Virtual Internship",
      issuer: "CodSoft",
      date: "10 Aug 2026 – 10 Sep 2026",
      certificateId: "b2425e5",
      imagePath: "assets/certificates/cert-codsoft-internship.jpg",
      certificateUrl: ""
    }
  },

  socialLinks: {
    linkedin: "https://www.linkedin.com/in/nilesh-pardhi/",
    github: "https://github.com/Nilesh-Pardhi",
    leetcode: "https://leetcode.com/u/nileshpardhi2006/",
    email: "npardhi83@gmail.com"
  },

  projects: {
    superstore: {
      id: "superstore",
      title: "E-Commerce Superstore Sales Analysis",
      githubUrl: "https://github.com/Nilesh-Pardhi/E-Commerce-Sales-Analysis.git",
      liveDemoUrl: "",
      hasLiveDemo: false
    },
    jobMarket: {
      id: "jobmarket",
      title: "AI Job Market Intelligence Platform",
      githubUrl: "https://github.com/Nilesh-Pardhi/AI_Job_Market_Intelligece_Platform.git",
      liveDemoUrl: "",
      hasLiveDemo: false
    },
    cricket: {
      id: "cricket",
      title: "ICC Men's Cricket World Cup 2023 Analysis",
      githubUrl: "https://github.com/Nilesh-Pardhi/ICC-World-Cup-2023-Analysis.git",
      liveDemoUrl: "",
      hasLiveDemo: false
    }
  },

  contactForm: {
    service: "resend",
    endpoint: "/api/contact",
    recipientEmail: "npardhi83@gmail.com"
  }
};

if (typeof window !== "undefined") {
  window.PORTFOLIO_CONFIG = PORTFOLIO_CONFIG;
}
