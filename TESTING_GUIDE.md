# Testing & Validation Guide

Verify that your portfolio website is working correctly.

## Prerequisites

- Backend running on `http://localhost:5000`
- Frontend running on `http://localhost:3000`
- MongoDB connected and seeded with sample data

---

## Backend Testing

### 1. Test API Health

**Using Browser:**

```
http://localhost:5000/api/health
```

**Expected Response:**

```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-01-01T..."
}
```

### 2. Test Projects Endpoint

**Using cURL:**

```bash
curl http://localhost:5000/api/projects
```

**Expected Response:**

- Status: 200
- Array of projects with fields: `title`, `description`, `technologies`, etc.

**Using Postman:**

- Set Method: GET
- URL: `http://localhost:5000/api/projects`
- Click Send

### 3. Test Skills Endpoint

```bash
curl http://localhost:5000/api/skills
```

**Expected Response:**

- Array of skills with `name`, `category`, `proficiency`

### 4. Test Contact Form Submission

```bash
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "subject": "Test Subject",
    "message": "This is a test message"
  }'
```

**Expected Response:**

```json
{
  "success": true,
  "message": "Your message has been sent successfully!",
  "data": {
    "_id": "...",
    "name": "Test User",
    "email": "test@example.com",
    "subject": "Test Subject",
    "message": "This is a test message",
    "status": "New",
    "createdAt": "..."
  }
}
```

### 5. Test Creating a Project (Admin)

```bash
curl -X POST http://localhost:5000/api/projects \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Project",
    "description": "A test project",
    "technologies": ["React", "Node.js"],
    "category": "Web Development",
    "featured": true
  }'
```

**Expected Response:**

- Status: 201 (Created)
- New project object with ID

### 6. Test Database Connection

Check backend logs for:

```
✅ Server running on port 5000
🌍 Environment: development
MongoDB connected: cluster...
```

---

## Frontend Testing

### 1. Test Page Load

**Visit:** `http://localhost:3000`

**Expected Results:**

- ✅ Page loads without errors
- ✅ Navigation bar visible at top
- ✅ Hero section displays
- ✅ No console errors (F12 → Console)

### 2. Test Navigation

**Click each nav link:**

- Home → Scrolls to hero
- Projects → Scrolls to projects section
- Skills → Scrolls to skills section
- Contact → Scrolls to contact form

### 3. Test Projects Section

**Expected:**

- ✅ Projects display in grid
- ✅ Project cards show title, description
- ✅ Technology tags visible
- ✅ "Live Demo" and "GitHub" links present (if available)
- ✅ Card hover effects work

### 4. Test Skills Section

**Expected:**

- ✅ Skills grouped by category
- ✅ Each skill shows proficiency level
- ✅ Cards display nicely
- ✅ Responsive layout on mobile

### 5. Test Contact Form

**Steps:**

1. Scroll to contact section
2. Fill in all fields:
   - Name: "John Test"
   - Email: "john@test.com"
   - Subject: "Test Subject"
   - Message: "This is a test"
3. Click "Send Message"

**Expected:**

- ✅ Button shows "Sending..." state
- ✅ Form clears after submission
- ✅ Success message appears
- ✅ Message saved in database

### 6. Test Responsive Design

**Mobile View (F12 → Toggle device):**

- ✅ Navigation adapts to mobile
- ✅ Projects stack into single column
- ✅ Form is readable on small screens
- ✅ No horizontal scrolling
- ✅ Images scale properly

**Tablet View (768px):**

- ✅ Layout adjusts for tablet
- ✅ Two-column grid for projects
- ✅ Readable navigation

**Desktop View (1200px+):**

- ✅ Multi-column grid works
- ✅ Proper spacing and alignment

### 7. Test API Communication

**Open Browser DevTools (F12):**

1. Go to Network tab
2. Visit each section
3. Check API calls:

**Expected calls:**

- `GET /api/projects` - Should return projects
- `GET /api/skills` - Should return skills

**Expected responses:**

- Status: 200
- Response body contains data

### 8. Test Error Handling

**Simulate backend down:**

1. Stop backend server
2. Refresh frontend
3. **Expected:** Graceful error message, not crash

**Test invalid input:**

1. Try submitting contact form with invalid email
2. **Expected:** Form validation prevents submission

---

## Database Testing

### 1. Verify Sample Data

**In MongoDB Atlas dashboard:**

1. Go to Collections
2. Check `portfolio.projects` - Should have 5 projects
3. Check `portfolio.skills` - Should have 20 skills
4. Check `portfolio.contacts` - New messages appear here

### 2. Verify Data Integrity

**Requirements:**

- All projects have required fields
- All skills have category and proficiency
- Contact messages have all fields

### 3. Test Data Persistence

**Steps:**

1. Submit contact form
2. Refresh page
3. Check database
4. **Expected:** Message remains in database

---

## Performance Testing

### 1. Page Load Speed

**Using Chrome DevTools:**

1. F12 → Lighthouse tab
2. Click "Analyze page load"
3. **Target Score:** > 80 performance

**Acceptable metrics:**

- First Contentful Paint (FCP): < 1.5s
- Largest Contentful Paint (LCP): < 2.5s
- Cumulative Layout Shift (CLS): < 0.1

### 2. API Response Time

**Measure with cURL:**

```bash
time curl http://localhost:5000/api/projects
```

**Expected:** < 100ms response time

### 3. Memory Usage

**Backend:**

1. `node --expose-gc server.js`
2. Monitor memory in Chrome DevTools

**Expected:** Stable memory usage

---

## Security Testing

### 1. Test CORS

**Expected:**

- Frontend can fetch from backend
- Other origins are blocked
- Credentials handled properly

### 2. Test Input Validation

**Try invalid inputs:**

- Empty fields in contact form
- Invalid email format
- Very long text
- SQL injection attempts (MongoDB injection)

**Expected:** All rejected gracefully

### 3. Test Environment Variables

**Verify:**

- `.env` files not exposed in public
- Sensitive data not in console logs
- API keys not visible in frontend code

### 4. Test Rate Limiting

**Expected (after implementation):**

- Multiple rapid requests blocked
- Proper error messages

---

## Browser Compatibility

### Test Browsers

| Browser       | Version | Status |
| ------------- | ------- | ------ |
| Chrome        | Latest  | ✅     |
| Firefox       | Latest  | ✅     |
| Safari        | Latest  | ✅     |
| Edge          | Latest  | ✅     |
| Mobile Safari | Latest  | ✅     |
| Mobile Chrome | Latest  | ✅     |

### Known Issues (if any)

- None yet!

---

## Automated Testing Checklist

- [ ] API health check passes
- [ ] Projects endpoint returns data
- [ ] Skills endpoint returns data
- [ ] Contact form submits successfully
- [ ] Frontend loads without errors
- [ ] Navigation works
- [ ] All pages responsive
- [ ] Database saves messages
- [ ] No console errors
- [ ] API calls logged correctly
- [ ] CORS headers correct
- [ ] Input validation works
- [ ] Forms clear after submit
- [ ] Mobile UI responsive
- [ ] Performance acceptable

---

## User Acceptance Testing

### Scenario 1: First Time Visitor

1. Load website
2. Browse projects
3. View skills
4. Read about you
5. **Expected:** Impressed with portfolio!

### Scenario 2: Recruiter

1. Visit portfolio
2. Click project links
3. Check GitHub
4. Submit contact form
5. **Expected:** All links work, easy to contact

### Scenario 3: Mobile User

1. Visit on phone
2. Navigate sections
3. Submit contact form
4. **Expected:** Seamless mobile experience

---

## Deployment Testing

### Before Deploying

**Checklist:**

- [ ] All environment variables configured
- [ ] Database connection string correct
- [ ] CORS URLs updated
- [ ] API endpoints working
- [ ] Frontend builds successfully
- [ ] No build warnings
- [ ] All features tested locally

### Post-Deployment

**Verify:**

- [ ] Frontend accessible at deployment URL
- [ ] Backend API responding
- [ ] Database connected
- [ ] Contact form works
- [ ] Links functional
- [ ] Mobile responsive
- [ ] Performance acceptable

---

## Test Results Template

```markdown
## Test Date: [Date]

## Tested By: [Your Name]

### Frontend

- [ ] Loads without errors
- [ ] All sections accessible
- [ ] Navigation working
- [ ] Responsive design
- [ ] Forms submit
- [ ] Links work

### Backend

- [ ] Server running
- [ ] Database connected
- [ ] API endpoints respond
- [ ] Data retrieved correctly
- [ ] Validation working

### Database

- [ ] Data persists
- [ ] Queries fast
- [ ] Indexes working

### Overall Status: ✅ PASS / ❌ FAIL

### Issues Found:

(List any bugs or issues)

### Notes:

(Additional observations)
```

---

## Continuous Testing

### Weekly Checks

- [ ] All API endpoints working
- [ ] Database healthy
- [ ] No memory leaks
- [ ] Performance metrics stable

### Monthly Tasks

- [ ] Update dependencies
- [ ] Review logs
- [ ] Security audit
- [ ] Backup verification

---

## Common Test Failures & Solutions

| Issue               | Cause                 | Solution                  |
| ------------------- | --------------------- | ------------------------- |
| 404 errors          | Backend not running   | Start backend server      |
| CORS error          | Frontend URL mismatch | Update FRONTEND_URL       |
| Connection timeout  | MongoDB down          | Check MongoDB Atlas       |
| Form not submitting | Validation error      | Check console for details |
| Styling broken      | CSS not loaded        | Clear browser cache       |
| Blank page          | React error           | Check browser console     |

---

## Performance Benchmarks

### Target Metrics

- Page Load: < 2 seconds
- API Response: < 100ms
- Lighthouse Score: > 80
- Mobile Score: > 70

### Current Performance

- Frontend: [Test and record]
- Backend: [Test and record]
- Database: [Test and record]

---

**All tests passed? You're ready to submit! 🎉**
