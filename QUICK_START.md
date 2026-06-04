# Quick Start Guide

Get your portfolio website running in minutes!

## Prerequisites

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **MongoDB** - [Free account at MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- **Git** - [Download](https://git-scm.com/)

## Step 1: MongoDB Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new project and cluster (free tier)
4. Create a database user with username and password
5. Add your IP to the network whitelist (or 0.0.0.0 for development)
6. Copy your connection string (it will look like: `mongodb+srv://username:password@cluster.mongodb.net/database`)

## Step 2: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file and update with your values
# Copy the connection string from MongoDB Atlas
# Edit .env file with your MongoDB URI

# Seed sample data
npm run seed

# Start the backend server
npm start
```

The backend will run on `http://localhost:5000`

### Backend Commands

```bash
# Development mode with auto-reload (requires nodemon)
npm run dev

# Seed database with sample data
npm run seed

# Production start
npm start
```

## Step 3: Frontend Setup

```bash
# Open a new terminal and navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the frontend development server
npm start
```

The frontend will automatically open at `http://localhost:3000`

## Testing the Application

1. **View Projects**: The homepage will display sample projects
2. **View Skills**: Scroll to the skills section to see all technologies
3. **Submit Contact Form**: Fill out and submit the contact form
4. **Admin Functions** (optional):
   - Add projects: `POST http://localhost:5000/api/projects`
   - Add skills: `POST http://localhost:5000/api/skills`

## API Endpoints

### Projects

- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get specific project
- `POST /api/projects` - Create project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Skills

- `GET /api/skills` - Get all skills
- `GET /api/skills/category/:category` - Get skills by category
- `POST /api/skills` - Create skill
- `PUT /api/skills/:id` - Update skill
- `DELETE /api/skills/:id` - Delete skill

### Contact

- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all messages (admin)
- `PUT /api/contact/:id` - Update message status (admin)
- `DELETE /api/contact/:id` - Delete message (admin)

### Health Check

- `GET /api/health` - Server health status

## Customization

### Update Portfolio Information

Edit `frontend/src/components/Hero.js` to customize:

- Your name and headline
- Your professional description

### Add Your Projects

Use the API or MongoDB:

```bash
curl -X POST http://localhost:5000/api/projects \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Your Project",
    "description": "Description",
    "technologies": ["React", "Node.js"],
    "link": "https://your-site.com",
    "github": "https://github.com/username/repo"
  }'
```

### Add Your Skills

```bash
curl -X POST http://localhost:5000/api/skills \
  -H "Content-Type: application/json" \
  -d '{
    "name": "React.js",
    "category": "Frontend",
    "proficiency": "Expert"
  }'
```

## File Structure

```
portfolio-website/
├── backend/
│   ├── config/              # Database configuration
│   ├── controllers/         # Business logic
│   ├── models/             # Database schemas
│   ├── routes/             # API routes
│   ├── scripts/
│   │   └── seed.js         # Sample data seeding
│   ├── server.js           # Main server file
│   ├── package.json
│   └── .env               # Environment variables
│
├── frontend/
│   ├── public/            # Static files
│   ├── src/
│   │   ├── api/          # API service
│   │   ├── components/   # React components
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css     # Styles
│   ├── package.json
│   └── .env
│
├── DEPLOYMENT_GUIDE.md    # Deployment instructions
├── QUICK_START.md        # This file
└── README.md
```

## Troubleshooting

### MongoDB Connection Error

- Verify MongoDB URI in `.env`
- Check IP is whitelisted in MongoDB Atlas
- Ensure credentials are correct

### CORS Error

- Verify `FRONTEND_URL` in backend `.env` matches frontend origin
- Check CORS middleware in `server.js`

### Port Already in Use

- Change port in backend `.env` (default: 5000)
- Change React port: `PORT=3001 npm start`

### Dependencies Won't Install

```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Next Steps

1. ✅ Get it running locally
2. 🔧 Customize with your information
3. 🚀 Deploy to Heroku/Vercel (see DEPLOYMENT_GUIDE.md)
4. 📝 Add your real projects
5. 🎨 Update styling to match your brand

## Getting Help

- Check logs: `npm start` shows all errors
- Verify `.env` files have correct values
- Ensure Node.js version: `node --version`
- Check MongoDB Atlas dashboard for connection issues

## Performance Tips

1. Add caching headers for static files
2. Optimize images before uploading
3. Use CDN for images
4. Enable gzip compression
5. Use environment-specific configurations

Happy coding! 🎉
