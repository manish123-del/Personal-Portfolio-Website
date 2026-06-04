# API Documentation

Complete API reference for the Portfolio Backend

## Base URL

```
http://localhost:5000/api
```

## Authentication

Currently, public endpoints don't require authentication. Admin endpoints should implement JWT authentication in production.

---

## Projects Endpoints

### Get All Projects

```
GET /projects
```

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "E-Commerce Platform",
      "description": "Full-stack e-commerce platform",
      "image": "/images/project.png",
      "technologies": ["React", "Node.js", "MongoDB"],
      "link": "https://example.com",
      "github": "https://github.com/username/repo",
      "featured": true,
      "category": "Web Development",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### Get Single Project

```
GET /projects/:id
```

**Parameters:**

- `id` (string, required) - Project ID

**Response:**

```json
{
  "success": true,
  "data": { ... }
}
```

### Create Project

```
POST /projects
```

**Body:**

```json
{
  "title": "New Project",
  "description": "Project description",
  "image": "/images/project.png",
  "technologies": ["React", "Node.js"],
  "link": "https://example.com",
  "github": "https://github.com/username/repo",
  "featured": false,
  "category": "Web Development"
}
```

**Required Fields:** `title`, `description`

**Response:**

```json
{
  "success": true,
  "data": { ... }
}
```

### Update Project

```
PUT /projects/:id
```

**Parameters:**

- `id` (string, required) - Project ID

**Body:** Any fields to update

**Response:**

```json
{
  "success": true,
  "data": { ... }
}
```

### Delete Project

```
DELETE /projects/:id
```

**Parameters:**

- `id` (string, required) - Project ID

**Response:**

```json
{
  "success": true,
  "message": "Project deleted successfully"
}
```

---

## Skills Endpoints

### Get All Skills

```
GET /skills
```

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "name": "React.js",
      "category": "Frontend",
      "proficiency": "Expert",
      "icon": "react-icon",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### Get Skills by Category

```
GET /skills/category/:category
```

**Parameters:**

- `category` (string, required) - Skill category
  - Valid values: `Frontend`, `Backend`, `Database`, `Tools`, `Languages`, `Other`

**Response:**

```json
{
  "success": true,
  "data": [ ... ]
}
```

### Create Skill

```
POST /skills
```

**Body:**

```json
{
  "name": "React.js",
  "category": "Frontend",
  "proficiency": "Expert",
  "icon": "react-icon"
}
```

**Required Fields:** `name`, `category`

**Proficiency Levels:** `Beginner`, `Intermediate`, `Advanced`, `Expert`

**Response:**

```json
{
  "success": true,
  "data": { ... }
}
```

### Update Skill

```
PUT /skills/:id
```

**Parameters:**

- `id` (string, required) - Skill ID

**Response:**

```json
{
  "success": true,
  "data": { ... }
}
```

### Delete Skill

```
DELETE /skills/:id
```

**Response:**

```json
{
  "success": true,
  "message": "Skill deleted successfully"
}
```

---

## Contact Endpoints

### Submit Contact Form

```
POST /contact
```

**Body:**

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Project Inquiry",
  "message": "I'm interested in your services"
}
```

**Required Fields:** `name`, `email`, `subject`, `message`

**Response:**

```json
{
  "success": true,
  "message": "Your message has been sent successfully!",
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "name": "John Doe",
    "email": "john@example.com",
    "subject": "Project Inquiry",
    "message": "I'm interested in your services",
    "status": "New",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Get All Contact Messages (Admin)

```
GET /contact
```

**Response:**

```json
{
  "success": true,
  "data": [ ... ]
}
```

### Update Contact Status (Admin)

```
PUT /contact/:id
```

**Parameters:**

- `id` (string, required) - Contact message ID

**Body:**

```json
{
  "status": "Read"
}
```

**Status Values:** `New`, `Read`, `Replied`

**Response:**

```json
{
  "success": true,
  "data": { ... }
}
```

### Delete Contact Message (Admin)

```
DELETE /contact/:id
```

**Response:**

```json
{
  "success": true,
  "message": "Contact deleted successfully"
}
```

---

## Health Check

### Server Status

```
GET /health
```

**Response:**

```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

---

## Error Handling

All error responses follow this format:

```json
{
  "success": false,
  "message": "Error message describing what went wrong"
}
```

### Common Status Codes

- `200` - OK
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Internal Server Error

---

## Request Examples

### Using cURL

**Get all projects:**

```bash
curl http://localhost:5000/api/projects
```

**Create a project:**

```bash
curl -X POST http://localhost:5000/api/projects \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My Project",
    "description": "A cool project"
  }'
```

**Submit contact form:**

```bash
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John",
    "email": "john@example.com",
    "subject": "Hello",
    "message": "I want to work with you"
  }'
```

### Using JavaScript/Axios

```javascript
import axios from "axios";

const API_URL = "http://localhost:5000/api";

// Get projects
const response = await axios.get(`${API_URL}/projects`);
console.log(response.data);

// Create project
const newProject = await axios.post(`${API_URL}/projects`, {
  title: "My Project",
  description: "A cool project",
});
console.log(newProject.data);

// Contact form
await axios.post(`${API_URL}/contact`, {
  name: "John",
  email: "john@example.com",
  subject: "Hello",
  message: "I want to work with you",
});
```

---

## Rate Limiting

Currently not implemented. Consider adding in production using packages like `express-rate-limit`.

## CORS

Frontend URL can be configured via `FRONTEND_URL` environment variable.

## Pagination

Not currently implemented. Consider adding for large datasets:

```
GET /projects?page=1&limit=10
```

---

## Future Enhancements

- [ ] Authentication & Authorization
- [ ] Pagination
- [ ] Search & Filtering
- [ ] Rate Limiting
- [ ] File Uploads
- [ ] Comments on Projects
- [ ] Analytics
- [ ] Admin Dashboard
