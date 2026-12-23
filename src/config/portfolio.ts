/**
 * CENTRAL PORTFOLIO CONFIGURATION
 * Edit this file to change the public-facing content across the site.
 *
 * Editing guide:
 * - Change contact info: edit personal.email, personal.location, and social.*
 * - Swap profile photo: replace /public/images/profile-placeholder.svg and update personal.photo below.
 * - Update resume: replace /public/resume.pdf with your latest PDF.
 * - Add/edit projects: append or edit objects in the projects array.
 * - Change form backend: update contact.formEndpoint with your Formspree endpoint.
 * - Rebrand colors: change theme.accentColor; it is applied site-wide via the --accent CSS variable.
 */

export type PortfolioProject = {
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  imageAlt: string;
  tags: string[];
  demoUrl: string;
  repoUrl: string;
  category: string;
  featured?: boolean;
};

export type PortfolioConfig = {
  personal: {
    name: string;
    initials: string;
    tagline: string;
    bio: string;
    about: string[];
    location: string;
    availability: string;
    currentFocus: string;
    photo: string;
    resume: string;
    email: string;
  };
  hero: {
    kicker: string;
    headline: string[];
    note: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
  };
  social: {
    github: string;
    linkedin: string;
    twitter: string;
  };
  projects: PortfolioProject[];
  skills: Record<string, string[]>;
  experience: Array<{
    kind: "work" | "education";
    role: string;
    company: string;
    period: string;
    location?: string;
    description: string[];
  }>;
  contact: {
    formEndpoint: string;
    heading: string;
    intro: string;
    successMessage: string;
    errorMessage: string;
  };
  navigation: Array<{ label: string; href: string }>;
  labels: {
    about: string;
    work: string;
    skills: string;
    experience: string;
    contact: string;
    resume: string;
    footerNote: string;
    copyright: string;
  };
  theme: {
    accentColor: string;
    accentSoft: string;
  };
};

export const portfolioConfig: PortfolioConfig = {
  personal: {
    name: "Samuel Jejeniwa",
    initials: "SJ",
    tagline: "Creative storytelling for brands that want to be remembered.",
    bio: "I turn ideas into thoughtful visual stories — through video, design and content that earns attention.",
    about: [
      "I’m a creative professional focused on video editing, visual storytelling and content creation. I enjoy finding the human idea inside a brief, then shaping it into work people actually want to watch.",
      "My experience spans social-first video, content planning, graphic design and audience engagement. I’ve contributed to work across education, consulting, music and brand-focused projects, and I bring a curious, adaptable approach to every collaboration.",
    ],
    location: "Ibadan, Nigeria",
    availability: "Open to freelance & creative collaborations",
    currentFocus: "Video-led brand storytelling",
    photo: "https://images.unsplash.com/photo-1731848357686-261852b76a93?auto=format&fit=crop&w=1000&q=85", // TODO: replace with /images/profile.jpg
    resume: "/resume.pdf", // TODO: add your latest PDF at /public/resume.pdf
    email: "samueliyanu28@gmail.com", // TODO: confirm this is the preferred public contact email
  },
  hero: {
    kicker: "Independent creative · Ibadan, Nigeria",
    headline: ["Ideas worth", "stopping for."],
    note: "I make video, content and creative direction feel less like advertising — and more like something you’d choose to watch.",
    primaryCta: "Explore selected work",
    secondaryCta: "Start a conversation",
    imageAlt: "Placeholder editorial portrait for a creative portfolio; replace with a personal production still or headshot",
  },
  social: {
    github: "https://github.com/izzydcreator",
    linkedin: "", // TODO: add your LinkedIn profile URL
    twitter: "", // TODO: add your X / Twitter profile URL
  },
  projects: [
    {
      title: "From long-form to social-first",
      eyebrow: "VIDEO EDITING · MUSIC",
      description: "A long-form YouTube feature reshaped into a focused 3:30 social cut, keeping the story intact while giving the edit a tighter rhythm.",
      image: "https://images.unsplash.com/photo-1757845524683-611470b2d7ce?auto=format&fit=crop&w=1400&q=85",
      imageAlt: "Creative video-editing workstation with camera gear and monitors",
      tags: ["Video editing", "Storytelling", "Social cut"],
      demoUrl: "", // TODO: add the published edit or a password-free portfolio link
      repoUrl: "", // TODO: add a relevant project repository only if one exists
      category: "Video",
      featured: true,
    },
    {
      title: "A story behind the frame",
      eyebrow: "CREATIVE DIRECTION · CONCEPT",
      description: "A concept-led approach to promotional content: build a recognisable story first, then let the product or service become part of it.",
      image: "https://images.unsplash.com/photo-1761370981309-219ac22752af?auto=format&fit=crop&w=1400&q=85",
      imageAlt: "A filmmaker operating a camera during a production setup",
      tags: ["Creative direction", "Campaign ideas", "Production"],
      demoUrl: "", // TODO: add a public case study or campaign reel
      repoUrl: "",
      category: "Campaigns",
    },
    {
      title: "Product stories, made tangible",
      eyebrow: "VISUAL CONTENT · CONCEPT",
      description: "A visual direction study for product-led content, using considered framing, texture and lighting to give everyday products more presence.",
      image: "https://images.unsplash.com/photo-1783905326791-c1fb6b8bc113?auto=format&fit=crop&w=1400&q=85",
      imageAlt: "Warm-toned skincare product still life photographed in a studio",
      tags: ["Product visuals", "Art direction", "Content"],
      demoUrl: "", // TODO: add a public case study or product reel
      repoUrl: "",
      category: "Visuals",
    },
  ],
  skills: {
    "Video & post-production": ["Video editing", "Short-form editing", "Story pacing", "Sound layering", "Photo editing"],
    "Creative & design": ["Visual storytelling", "Creative writing", "Graphic design", "Campaign concepts", "AI visuals"],
    "Social & strategy": ["Content strategy", "Social media management", "Audience engagement", "Performance monitoring", "Content planning"],
    "Tools": ["Canva", "PixelLab", "VN Editor", "Google Workspace"],
  },
  experience: [
    {
      kind: "work",
      role: "Remote Video Editor Intern",
      company: "Renee Washington Media & Consulting",
      period: "Aug 2026 — Present",
      location: "Remote",
      description: [
        "Edit social-first videos for stories, promotion and professional communication, including vlogs and montage-style pieces.",
        "Repurpose longer footage into concise formats and organise finished files so collaborators can access the right assets.",
      ],
    },
    {
      kind: "work",
      role: "Remote Social Media Manager",
      company: "Diddar Academy",
      period: "Aug 2026 — Present",
      location: "Remote",
      description: [
        "Support content creation and audience engagement across LinkedIn, Facebook, Instagram, TikTok and X.",
        "Contribute to a consistent publishing presence through platform-aware content and day-to-day page management.",
      ],
    },
    {
      kind: "work",
      role: "Independent Creative",
      company: "Freelance projects",
      period: "Ongoing",
      location: "Ibadan / Remote",
      description: [
        "Create and adapt visual assets, videos and social content for different briefs and audience types.",
        "Work across media, education, health, technology and consulting themes, with an emphasis on learning quickly and communicating clearly.",
      ],
    },
    {
      kind: "education",
      role: "BSc Computer Science",
      company: "University of the People",
      period: "Sept 2026 — Present",
      location: "Online",
      description: ["Undergraduate study alongside ongoing creative and client work."],
    },
    {
      kind: "education",
      role: "West African Senior School Certificate",
      company: "Honeycomb Comprehensive College",
      period: "Completed Jul 2025",
      location: "Ibadan, Nigeria",
      description: ["Secondary education."],
    },
  ],
  contact: {
    formEndpoint: "https://formspree.io/f/YOUR_ID", // TODO: replace YOUR_ID with your Formspree form ID
    heading: "Have something worth making?",
    intro: "Tell me what you’re working on, what you want people to feel, or where the idea is still taking shape. I’m open to thoughtful projects and collaborations.",
    successMessage: "Thanks for reaching out. Your message has been sent.",
    errorMessage: "Something went wrong. Please try again or email me directly.",
  },
  navigation: [
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],
  labels: {
    about: "A little about me",
    work: "Selected work",
    skills: "What I bring to the frame",
    experience: "The path so far",
    contact: "Let’s make something matter",
    resume: "Download résumé",
    footerNote: "Made with intention, in Ibadan.",
    copyright: "All rights reserved.",
  },
  theme: {
    accentColor: "#D66B4D",
    accentSoft: "#F4E5DF",
  },
};
