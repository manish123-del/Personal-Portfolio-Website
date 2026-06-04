const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Please provide a project title"],
      trim: true,
      maxlength: [100, "Title cannot be more than 100 characters"],
    },
    description: {
      type: String,
      required: [true, "Please provide a project description"],
      maxlength: [1000, "Description cannot be more than 1000 characters"],
    },
    image: {
      type: String,
      default: "/images/default-project.png",
    },
    technologies: [
      {
        type: String,
        trim: true,
      },
    ],
    link: {
      type: String,
      default: "",
    },
    github: {
      type: String,
      default: "",
    },
    featured: {
      type: Boolean,
      default: false,
    },
    category: {
      type: String,
      enum: ["Web Development", "Mobile App", "Data Science", "AI/ML", "Other"],
      default: "Web Development",
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Project", projectSchema);
