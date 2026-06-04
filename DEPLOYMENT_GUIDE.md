# Deployment Guide

## Deploy Backend to Heroku

### Prerequisites

- Heroku account (https://www.heroku.com)
- Heroku CLI installed (https://devcenter.heroku.com/articles/heroku-cli)
- Git installed

### Steps

1. **Login to Heroku**

```bash
heroku login
```

2. **Create a new Heroku app**

```bash
heroku create your-portfolio-api
```

3. **Set Environment Variables**

```bash
heroku config:set MONGODB_URI=your_mongodb_connection_string
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your_secret_key
heroku config:set FRONTEND_URL=https://your-frontend-domain.com
```

4. **Deploy**

```bash
git push heroku main
```

5. **View Logs**

```bash
heroku logs --tail
```

## Deploy Frontend to Vercel

### Steps

1. **Connect GitHub to Vercel**
   - Go to https://vercel.com
   - Click "New Project"
   - Select your GitHub repository
   - Click "Import"

2. **Configure Environment Variables**
   - In Vercel project settings, go to Environment Variables
   - Add: `REACT_APP_API_URL=https://your-portfolio-api.herokuapp.com/api`

3. **Deploy**
   - Vercel automatically deploys on git push to main branch

## Deploy Backend to Railway.app (Alternative to Heroku)

### Steps

1. **Sign up at Railway.app**
   - Go to https://railway.app
   - Login with GitHub

2. **Create New Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"

3. **Add Environment Variables**
   - In Railway project, add all environment variables
   - Create PostgreSQL or MySQL plugin if needed

4. **Deploy**
   - Railway automatically deploys from GitHub

## Deploy Frontend to Netlify

### Steps

1. **Connect GitHub to Netlify**
   - Go to https://netlify.com
   - Click "New site from Git"
   - Select GitHub
   - Choose your repository

2. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `build`

3. **Add Environment Variables**
   - In Netlify, go to Site settings → Build & deploy → Environment
   - Add: `REACT_APP_API_URL=your_api_url`

4. **Deploy**
   - Netlify automatically deploys on git push

## Set Up MongoDB Atlas

1. **Create Account** at https://www.mongodb.com/cloud/atlas

2. **Create a Cluster**
   - Select free tier
   - Choose your region

3. **Add IP to Whitelist**
   - Go to Security → Network Access
   - Add your IP (or 0.0.0.0 for all)

4. **Create Database User**
   - Go to Database Access
   - Create user with password

5. **Get Connection String**
   - Click "Connect" on your cluster
   - Select "Connect your application"
   - Copy the connection string
   - Replace `<username>`, `<password>`, and `<dbname>`

## Database Seeding

### Seed Sample Data

Create `backend/scripts/seed.js`:

```javascript
require("dotenv").config();
const mongoose = require("mongoose");
const Project = require("../models/Project");
const Skill = require("../models/Skill");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("Database connection failed:", error);
    process.exit(1);
  }
};

const seedProjects = async () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce platform with payment integration",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      link: "https://example.com",
      github: "https://github.com/example",
      featured: true,
      category: "Web Development",
    },
    {
      title: "Blog Application",
      description: "Modern blog with comments and user authentication",
      technologies: ["React", "Express.js", "PostgreSQL"],
      link: "https://example.com",
      github: "https://github.com/example",
      featured: true,
      category: "Web Development",
    },
  ];

  try {
    await Project.deleteMany();
    await Project.insertMany(projects);
    console.log("Projects seeded successfully");
  } catch (error) {
    console.error("Error seeding projects:", error);
  }
};

const seedSkills = async () => {
  const skills = [
    { name: "JavaScript", category: "Languages", proficiency: "Expert" },
    { name: "React.js", category: "Frontend", proficiency: "Advanced" },
    { name: "Node.js", category: "Backend", proficiency: "Advanced" },
    { name: "MongoDB", category: "Database", proficiency: "Advanced" },
    { name: "Express.js", category: "Backend", proficiency: "Advanced" },
    { name: "CSS/Tailwind", category: "Frontend", proficiency: "Expert" },
  ];

  try {
    await Skill.deleteMany();
    await Skill.insertMany(skills);
    console.log("Skills seeded successfully");
  } catch (error) {
    console.error("Error seeding skills:", error);
  }
};

const runSeed = async () => {
  await connectDB();
  await seedProjects();
  await seedSkills();
  await mongoose.connection.close();
  console.log("Seeding completed");
};

runSeed();
```

Run with: `node backend/scripts/seed.js`

## Continuous Deployment

### GitHub Actions (Recommended)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: akhileshns/heroku-deploy@v3.12.12
        with:
          heroku_api_key: ${{ secrets.HEROKU_API_KEY }}
          heroku_app_name: your-portfolio-api
          heroku_email: your-email@example.com

  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Vercel deployment
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

## Troubleshooting

### Backend not connecting to database

- Check MongoDB URI in environment variables
- Verify MongoDB Atlas whitelist includes your IP
- Ensure credentials are correct

### Frontend not fetching data

- Verify API URL in .env
- Check CORS settings on backend
- Ensure backend is running and accessible

### Deploy fails

- Check deployment logs
- Verify all environment variables are set
- Ensure Node.js version compatibility
- Check for port conflicts

## Monitoring

- **Heroku**: `heroku logs --tail`
- **Vercel**: View deployment logs in dashboard
- **MongoDB Atlas**: Use built-in monitoring dashboard
- **Application**: Add error tracking (Sentry, LogRocket)

## Security Best Practices

1. Never commit `.env` files
2. Use strong JWT secrets
3. Enable HTTPS on all connections
4. Set up rate limiting
5. Validate and sanitize all inputs
6. Use environment-specific configurations
7. Keep dependencies updated
8. Use CORS wisely
