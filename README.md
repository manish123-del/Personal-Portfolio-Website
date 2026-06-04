# Personal Portfolio Website

A full-stack personal portfolio application to showcase projects and skills.

## Features

- **Frontend**: React.js with modern UI components
- **Backend**: Node.js with Express.js
- **Database**: MongoDB for storing project details
- **Deployment**: Ready for Vercel, Netlify, or Heroku

## Project Structure

```
portfolio-website/
├── frontend/          # React application
├── backend/           # Express.js server
├── README.md
└── deployment-guide.md
```

## Quick Start

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Setup

#### 1. Backend Setup

```bash
cd backend
npm install
# Create .env file with MongoDB URI and port
npm start
```

#### 2. Frontend Setup

```bash
cd frontend
npm install
npm start
```

The application will be available at `http://localhost:3000`

## Tech Stack

- **Frontend**: React.js, CSS3, Axios
- **Backend**: Express.js, Mongoose, CORS
- **Database**: MongoDB
- **Deployment**: Vercel/Netlify (Frontend), Heroku/Railway (Backend)

## Environment Variables

### Backend (.env)

```
PORT=5000
MONGODB_URI=your_mongodb_connection_string
NODE_ENV=development
```

### Frontend (.env)

```
REACT_APP_API_URL=http://localhost:5000
```

## API Endpoints

### Projects

- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get specific project
- `POST /api/projects` - Create project (admin)
- `PUT /api/projects/:id` - Update project (admin)
- `DELETE /api/projects/:id` - Delete project (admin)

### Skills

- `GET /api/skills` - Get all skills

### Contact

- `POST /api/contact` - Submit contact form

## Deployment

### Deploy Backend to Heroku

1. Create a Heroku account and install Heroku CLI
2. Run: `heroku create your-app-name`
3. Set environment variables: `heroku config:set MONGODB_URI=your_uri`
4. Deploy: `git push heroku main`

### Deploy Frontend to Vercel

1. Connect your GitHub repo to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push

## Author

Your Name - [Your Portfolio]

## License

MIT
