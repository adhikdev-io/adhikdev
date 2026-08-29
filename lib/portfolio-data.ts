export interface PortfolioProject {
  title: string;
  projectHeading: string;
  description: string;
  imageUrl: string;
  features: string[];
  techstack: Record<string, string>;
  projectUrl?: string;
  githubUrl: string;
  theme: string;
  gradient_from?: string;
  gradient_via?: string;
  gradient_to?: string;
}

export const portfolioProfile = {
  name: "Adhik Dev",
  headline: "Freelancer & Web Developer | AI-Powered Solutions",
  summary:
    "Self-taught freelancer who builds websites and delivers tech solutions. Juggling studies with freelancing, specializing in web development, graphic design, and email management with AI assistance.",
  email: "adhikdev.io@gmail.com",
  phone: "+91 8138816146",
  location: "Ernakulam, Kerala, India",
  socialLinks: {
    github: "https://github.com/adhikdev-io",
    linkedin: "https://www.linkedin.com/in/adhik-dev-i-r-4b93ab432/",
    instagram: "https://www.instagram.com/aa_dhik.hhh_/",
  },
  education: [
    {
      degree: "Higher Secondary Education",
      institution: "Kerala Board",
      period: "Completed",
      grade: "Pursuing further studies",
    },
  ],
  skills: {
    programmingLanguages: ["JavaScript", "Python", "HTML5"],
    frontend: ["React.js", "Tailwind CSS", "HTML/CSS", "JSON"],
    backend: ["Node.js", "Express.js", "MongoDB"],
    toolsAndTechnologies: [
      "Git",
      "GitHub",
      "AI Tools",
      "Figma",
      "Email Marketing",
      "Video Editing",
      "Graphic Design",
      "ChatGPT",
      "Gemini",
    ],
  },
  workExperience: [
    {
      title: "Freelance Web Developer",
      company: "Self-Employed",
      period: "2024 - Present",
      description:
        "Building responsive websites for small businesses and e-commerce platforms. Specializing in online ordering systems, slot booking, and business information pages.",
      link: "https://github.com/adhikdev-io",
    },
    {
      title: "Freelance Designer & Content Creator",
      company: "Self-Employed",
      period: "2024 - Present",
      description:
        "Providing email marketing templates, video editing, and graphic design services for various small businesses and startups.",
      link: "https://www.instagram.com/aa_dhik.hhh_/",
    },
    {
      title: "Student & Tech Enthusiast",
      company: "Learning & Building",
      period: "Ongoing",
      description:
        "Continuously learning new technologies and frameworks while building projects and helping others with tech-related tasks.",
      link: "https://github.com/adhikdev-io",
    },
  ],
};

export const allProjects: PortfolioProject[] = [
  {
    title: "E-Commerce Website with Online Ordering System",
    projectHeading: "E-Commerce Platform",
    description:
      "Responsive e-commerce website built for small businesses featuring an intuitive online ordering system.",
    imageUrl: "ecommerce.jpg",
    features: [
      "Built a fully responsive e-commerce platform with product catalog and filtering.",
      "Implemented a seamless online ordering system with real-time order tracking.",
      "Integrated payment gateway for secure transactions.",
      "Created admin dashboard for inventory management and order processing.",
      "Optimized for mobile and desktop experiences.",
    ],
    techstack: {
      React: "react-icon.png",
      "Tailwind CSS": "tailwind-icon.svg",
      HTML5: "html-icon.webp",
      JavaScript: "javascript-icon.webp",
      "Express.js": "express-icon.png",
      MongoDB: "mongodb-icon.webp",
    },
    githubUrl: "https://github.com/adhikdev-io",
    theme: "#6366f1",
    gradient_from: "#818cf8",
    gradient_via: "#6366f1",
    gradient_to: "#4338ca",
  },
  {
    title: "Slot Booking & Appointment Management System",
    projectHeading: "Slot Booking System",
    description:
      "Smart appointment booking system for businesses to manage customer slots and schedules efficiently.",
    imageUrl: "slotbooking.jpg",
    features: [
      "Real-time slot availability management and calendar integration.",
      "Automated email and SMS notifications for bookings.",
      "Customer self-service booking interface with payment integration.",
      "Admin panel for managing availability and viewing bookings.",
      "Responsive design for mobile and web platforms.",
    ],
    techstack: {
      React: "react-icon.png",
      "Node.js": "nodejs-icon.png",
      MongoDB: "mongodb-icon.webp",
      "Tailwind CSS": "tailwind-icon.svg",
      JavaScript: "javascript-icon.webp",
      Express: "express-icon.png",
    },
    githubUrl: "https://github.com/adhikdev-io",
    theme: "#ec4899",
    gradient_from: "#f472b6",
    gradient_via: "#ec4899",
    gradient_to: "#be185d",
  },
  {
    title: "Business Information & Profile Website",
    projectHeading: "Business Profile Portal",
    description:
      "Professional business information website designed to showcase company services and build online presence.",
    imageUrl: "businessprofile.jpg",
    features: [
      "Beautifully designed landing page showcasing business services and offerings.",
      "Complete company information, team profiles, and contact details.",
      "Service showcase with detailed descriptions and pricing.",
      "Contact form with email notification system.",
      "SEO-optimized and fully responsive design.",
    ],
    techstack: {
      HTML5: "html-icon.webp",
      CSS: "css-icon.webp",
      JavaScript: "javascript-icon.webp",
      "Tailwind CSS": "tailwind-icon.svg",
      React: "react-icon.png",
    },
    githubUrl: "https://github.com/adhikdev-io",
    theme: "#14b8a6",
    gradient_from: "#2dd4bf",
    gradient_via: "#14b8a6",
    gradient_to: "#0d9488",
  },
  {
    title: "Email Marketing Templates & Automation",
    projectHeading: "Email Marketing Solutions",
    description:
      "Professional email templates and marketing automation setup for businesses to enhance customer engagement.",
    imageUrl: "emailmarketing.jpg",
    features: [
      "Designed responsive HTML email templates for marketing campaigns.",
      "Set up email automation workflows for customer engagement.",
      "Created personalized email sequences for lead nurturing.",
      "Implemented A/B testing strategies for better open rates.",
      "Newsletter and promotional email template library.",
    ],
    techstack: {
      HTML5: "html-icon.webp",
      CSS: "css-icon.webp",
      JavaScript: "javascript-icon.webp",
      "Email Marketing Tools": "email-icon.png",
    },
    githubUrl: "https://github.com/adhikdev-io",
    theme: "#f59e0b",
    gradient_from: "#fbbf24",
    gradient_via: "#f59e0b",
    gradient_to: "#d97706",
  },
  {
    title: "Video Editing & Content Creation Services",
    projectHeading: "Video Production Portfolio",
    description:
      "Professional video editing and content creation services for social media, marketing, and promotional videos.",
    imageUrl: "videoediting.jpg",
    features: [
      "Professional video editing for product promotions and testimonials.",
      "Social media optimized video content creation.",
      "Graphic overlays, transitions, and motion graphics.",
      "Color grading and audio synchronization.",
      "Fast turnaround with delivery in multiple formats and resolutions.",
    ],
    techstack: {
      "Video Editing": "premiere-icon.jpg",
      Graphics: "graphics-icon.png",
      "Content Creation": "media-icon.png",
    },
    githubUrl: "https://github.com/adhikdev-io",
    theme: "#8b5cf6",
    gradient_from: "#a78bfa",
    gradient_via: "#8b5cf6",
    gradient_to: "#6d28d9",
  },
  {
    title: "Graphic Design & Brand Identity Services",
    projectHeading: "Graphic Design Portfolio",
    description:
      "Creative graphic design services including logos, banners, social media graphics, and brand identity design.",
    imageUrl: "graphicdesign.jpg",
    features: [
      "Custom logo design and brand identity creation.",
      "Social media graphics and promotional banners.",
      "Print design including flyers, brochures, and business cards.",
      "UI/UX design for web and mobile applications.",
      "Fast revisions and unlimited design concepts.",
    ],
    techstack: {
      Figma: "figma-icon.png",
      Design: "design-icon.png",
      Branding: "branding-icon.png",
    },
    githubUrl: "https://github.com/adhikdev-io",
    theme: "#ef4444",
    gradient_from: "#f87171",
    gradient_via: "#ef4444",
    gradient_to: "#dc2626",
  },
];

export const featuredProjects: PortfolioProject[] = allProjects.slice(0, 3);
