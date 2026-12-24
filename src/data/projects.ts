export type ProjectCategory =
  | "networkSecurity"
  | "development"
  | "robotics"
  | "ai"
  | "entrepreneurship";

export type ProjectRoleKey =
  | "role.research"
  | "role.project"
  | "role.projectLead"
  | "role.study";

export type ProjectStatusKey =
  | "status.completed"
  | "status.research"
  | "status.inProgress"
  | "status.study"
  | "status.studyInProgress";

export type Project = {
  id: string;
  anchor: string;
  category: ProjectCategory;
  additionalCategories?: ProjectCategory[];
  featured?: boolean;
  roleKey: ProjectRoleKey;
  statusKey: ProjectStatusKey;
  tech: string[];
  link: string;
};

export const projects: Project[] = [
  {
    id: "wids",
    anchor: "wids",
    category: "networkSecurity",
    featured: true,
    roleKey: "role.research",
    statusKey: "status.research",
    tech: ["IEEE 802.11", "4-gram features", "Random Forest", "AWID"],
    link: "/projects/wids",
  },
  {
    id: "wips",
    anchor: "wips",
    category: "networkSecurity",
    featured: true,
    roleKey: "role.research",
    statusKey: "status.research",
    tech: ["Wi-Fi security", "PPO", "Simulation", "Virtual lab"],
    link: "/projects/wips",
  },
  {
    id: "gan-sr",
    anchor: "gansr",
    category: "ai",
    featured: true,
    roleKey: "role.project",
    statusKey: "status.completed",
    tech: ["Python", "GAN", "Computer Vision", "Deep Learning"],
    link: "/projects/gan-sr",
  },
  {
    id: "realtime-chat",
    anchor: "realtime-chat",
    category: "development",
    featured: true,
    roleKey: "role.project",
    statusKey: "status.completed",
    tech: ["Node.js", "React", "MySQL", "WebSockets"],
    link: "/projects/realtime-chat",
  },
  {
    id: "smart-campus",
    anchor: "smart-campus",
    category: "robotics",
    featured: true,
    roleKey: "role.projectLead",
    statusKey: "status.completed",
    tech: [
      "Solar monitoring",
      "Climate automation",
      "Presence detection",
      "Real-time web",
    ],
    link: "/projects/smart-campus",
  },
  {
    id: "taktikprod",
    anchor: "taktikprod",
    category: "development",
    roleKey: "role.project",
    statusKey: "status.completed",
    tech: ["React", "Express", "MongoDB", "Scrum"],
    link: "/projects/taktikprod",
  },
  {
    id: "leaflancer",
    anchor: "leaflancer",
    category: "entrepreneurship",
    additionalCategories: ["development"],
    featured: true,
    roleKey: "role.study",
    statusKey: "status.studyInProgress",
    tech: [
      "Django",
      "Next.js",
      "MetaMask",
      "Google",
      "Market analysis",
      "Business model",
      "Financing plan",
    ],
    link: "/projects/leaflancer",
  },
];
