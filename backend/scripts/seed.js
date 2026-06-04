require("dotenv").config();
const mongoose = require("mongoose");
const Project = require("../models/Project");
const Skill = require("../models/Skill");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ Connected to MongoDB");
  } catch (error) {
    console.error("❌ Database connection failed:", error);
    process.exit(1);
  }
};

const seedProjects = async () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "Full-stack e-commerce platform with product catalog, shopping cart, and payment integration using Stripe. Features include user authentication, order management, and admin dashboard.",
      technologies: ["React.js", "Node.js", "MongoDB", "Stripe", "Express.js"],
      link: "https://myecommerce-demo.com",
      github: "https://github.com/username/ecommerce-platform",
      featured: true,
      category: "Web Development",
    },
    {
      title: "Blog Application",
      description:
        "Modern blog application with rich text editor, comments, user authentication, and markdown support. Includes SEO optimization and social media integration.",
      technologies: ["React.js", "Express.js", "PostgreSQL", "JWT"],
      link: "https://myblog-demo.com",
      github: "https://github.com/username/blog-app",
      featured: true,
      category: "Web Development",
    },
    {
      title: "Task Management App",
      description:
        "Collaborative task management application with real-time updates, team collaboration features, and project tracking. Built with WebSocket for live updates.",
      technologies: ["React.js", "Node.js", "MongoDB", "Socket.io"],
      link: "https://tasks-demo.com",
      github: "https://github.com/username/task-manager",
      featured: true,
      category: "Web Development",
    },
    {
      title: "Weather Dashboard",
      description:
        "Real-time weather dashboard fetching data from OpenWeatherMap API. Shows current weather, forecast, and weather alerts with beautiful UI.",
      technologies: ["React.js", "Axios", "CSS3"],
      link: "https://weather-app-demo.com",
      github: "https://github.com/username/weather-dashboard",
      featured: false,
      category: "Web Development",
    },
    {
      title: "Social Media Analytics",
      description:
        "Analytics dashboard for tracking social media metrics across multiple platforms. Includes data visualization with charts and detailed reporting.",
      technologies: ["React.js", "Chart.js", "REST API"],
      link: "https://analytics-demo.com",
      github: "https://github.com/username/social-analytics",
      featured: false,
      category: "Web Development",
    },
  ];

  try {
    await Project.deleteMany({});
    const result = await Project.insertMany(projects);
    console.log(`✅ ${result.length} projects seeded successfully`);
  } catch (error) {
    console.error("❌ Error seeding projects:", error);
  }
};

const seedSkills = async () => {
  const skills = [
    // Frontend
    { name: "React.js", category: "Frontend", proficiency: "Expert" },
    { name: "JavaScript", category: "Languages", proficiency: "Expert" },
    { name: "HTML/CSS", category: "Frontend", proficiency: "Expert" },
    { name: "Tailwind CSS", category: "Frontend", proficiency: "Advanced" },
    { name: "Redux", category: "Frontend", proficiency: "Advanced" },
    { name: "Vue.js", category: "Frontend", proficiency: "Intermediate" },

    // Backend
    { name: "Node.js", category: "Backend", proficiency: "Expert" },
    { name: "Express.js", category: "Backend", proficiency: "Expert" },
    { name: "Python", category: "Languages", proficiency: "Advanced" },
    { name: "Django", category: "Backend", proficiency: "Advanced" },
    { name: "RESTful APIs", category: "Backend", proficiency: "Expert" },
    { name: "GraphQL", category: "Backend", proficiency: "Intermediate" },

    // Database
    { name: "MongoDB", category: "Database", proficiency: "Expert" },
    { name: "PostgreSQL", category: "Database", proficiency: "Advanced" },
    { name: "MySQL", category: "Database", proficiency: "Advanced" },
    { name: "Firebase", category: "Database", proficiency: "Intermediate" },

    // Tools
    { name: "Git", category: "Tools", proficiency: "Expert" },
    { name: "Docker", category: "Tools", proficiency: "Advanced" },
    { name: "VS Code", category: "Tools", proficiency: "Expert" },
    { name: "Webpack", category: "Tools", proficiency: "Advanced" },
    { name: "Jest", category: "Tools", proficiency: "Intermediate" },
  ];

  try {
    await Skill.deleteMany({});
    const result = await Skill.insertMany(skills);
    console.log(`✅ ${result.length} skills seeded successfully`);
  } catch (error) {
    console.error("❌ Error seeding skills:", error);
  }
};

const runSeed = async () => {
  console.log("🌱 Starting database seeding...");
  await connectDB();
  await seedProjects();
  await seedSkills();
  await mongoose.connection.close();
  console.log("✅ Seeding completed successfully!");
};

// Run seed if this file is executed directly
if (require.main === module) {
  runSeed();
}

module.exports = { seedProjects, seedSkills };
