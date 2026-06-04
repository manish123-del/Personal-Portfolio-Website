# 🚀 START HERE - Getting Your Portfolio Running

Welcome! Follow this guide to get your portfolio website up and running in **less than 10 minutes**.

## Step 1: Verify You Have Everything

Open Command Prompt/PowerShell and run:

```powershell
node --version
npm --version
git --version
```

If any command fails, install [Node.js](https://nodejs.org/) first.

## Step 2: Set Up MongoDB (Free Cloud Database)

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up with email
3. Create a free cluster
4. Create a database user
5. Get your connection string (looks like: `mongodb+srv://username:password@...`)
6. Copy this somewhere safe - you'll need it soon!

## Step 3: Set Up Backend

Open PowerShell in the `backend` folder:

```powershell
# Install dependencies
npm install

# Create .env file - VERY IMPORTANT!
# Right-click in backend folder → New File → .env
# Copy-paste this and replace YOUR_MONGODB_URI:

"""
PORT=5000
MONGODB_URI=YOUR_MONGODB_URI
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key_here_12345
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
FRONTEND_URL=http://localhost:3000
"""

# Start the backend
npm start
```

**You should see:**

```
✅ Server running on port 5000
🌍 Environment: development
MongoDB connected: cluster0...
```

If there's an error, check your MongoDB URI in `.env`

## Step 4: Set Up Frontend (New Terminal/PowerShell)

Open PowerShell in the `frontend` folder:

```powershell
# Install dependencies
npm install

# Start the frontend
npm start
```

**It will automatically open** `http://localhost:3000` in your browser

## Step 5: Populate with Sample Data (Optional New Terminal)

```powershell
cd backend
npm run seed
```

**Result:** Your database will be filled with 5 sample projects and 20+ skills!

## ✅ That's It! Your Portfolio Is Running!

Visit: `http://localhost:3000`

---

## 🧪 Quick Tests

### Test 1: View Projects

- You should see sample projects displayed

### Test 2: View Skills

- Scroll down to see skills organized by category

### Test 3: Submit Contact Form

- Fill out the form
- Click "Send Message"
- You should see a success message

### Test 4: Check Backend

- Visit `http://localhost:5000/api/health`
- You should see: `{"success":true,"message":"Server is running"}`

---

## 🎨 Next: Customize Your Portfolio

### Add Your Name

Edit: `frontend/src/components/Hero.js`

Change:

```javascript
<h1>Hi, I'm a Full Stack Developer</h1>
```

To:

```javascript
<h1>Hi, I'm [Your Name]</h1>
```

### Add Your Projects

**Option 1: Use MongoDB Atlas GUI**

1. Go to MongoDB Atlas
2. Go to Collections
3. Find `projects`
4. Click "Insert Document"
5. Fill in project details

**Option 2: Use API (Advanced)**

```powershell
curl -X POST http://localhost:5000/api/projects `
  -H "Content-Type: application/json" `
  -d '{
    "title":"My Project",
    "description":"Project details",
    "technologies":["React","Node.js"],
    "link":"https://project-url.com"
  }'
```

### Update Colors

Edit: `frontend/src/index.css`

Look for `:root {` and change:

```css
--primary-color: #2563eb; /* Change this blue */
--accent-color: #dc2626; /* Change this red */
--text-dark: #1f2937; /* Change this dark color */
```

---

## 🚀 When Ready to Deploy

Read: `DEPLOYMENT_GUIDE.md` in the main folder

It has step-by-step instructions for:

- Deploying to Heroku (Backend)
- Deploying to Vercel (Frontend)
- Setting up MongoDB Atlas
- Connecting everything together

---

## 🆘 Troubleshooting

### Issue: Backend won't start

```
Error: ENOENT: no such file or directory
```

**Solution:** Make sure `.env` file exists in `backend` folder

### Issue: MongoDB connection error

```
Error: MongoError: connect ECONNREFUSED
```

**Solution:**

1. Check MongoDB URI in `.env`
2. Verify IP is whitelisted in MongoDB Atlas
3. Verify username/password are correct

### Issue: Frontend shows "Failed to load projects"

**Solution:**

1. Make sure backend is running (`npm start` in backend folder)
2. Check browser console (F12) for error details
3. Verify `REACT_APP_API_URL` in `frontend/.env`

### Issue: Port already in use

**Solution:**

```powershell
# Kill the process using port 5000
netstat -ano | findstr :5000
taskkill /PID [PID_NUMBER] /F
```

### Issue: npm install fails

**Solution:**

```powershell
npm cache clean --force
rm -r node_modules
npm install
```

---

## 📚 Documentation Files

Now that it's running, explore these files for more info:

1. **QUICK_START.md** - Detailed setup guide
2. **API_DOCUMENTATION.md** - All API endpoints explained
3. **DEPLOYMENT_GUIDE.md** - Deploy to production
4. **TESTING_GUIDE.md** - How to test everything
5. **PROJECT_SUMMARY.md** - Architecture overview

---

## 💡 Pro Tips

1. **Keep both terminals open** (backend + frontend) while developing
2. **Use Chrome DevTools** (F12) to debug frontend
3. **Check browser console** for error messages
4. **Refresh page** if data doesn't appear
5. **Hot reload** - Frontend auto-updates when you save files
6. **Restart backend** when you modify backend code

---

## 🎯 Your Submission Includes

✅ Complete React frontend
✅ Complete Node.js backend
✅ MongoDB database setup
✅ 5 sample projects
✅ 20+ sample skills
✅ Working contact form
✅ Deployment guides
✅ Full documentation
✅ Production-ready code

---

## 🎓 What to Show Your HR Manager

### Live Demo

1. Show the website working locally
2. Navigate through projects
3. Show skills section
4. Submit contact form
5. Show the message in database

### Code

1. Show the clean, organized code structure
2. Explain the backend API
3. Show the database setup
4. Mention the documentation provided

### Deployment

1. Show deployment instructions
2. Mention multiple platform support
3. Explain the CI/CD readiness

---

## 📋 Checklist Before Submitting

- [ ] Backend running on http://localhost:5000
- [ ] Frontend running on http://localhost:3000
- [ ] Can see projects and skills
- [ ] Contact form works
- [ ] No errors in console (F12)
- [ ] MongoDB has sample data
- [ ] All files included in submission
- [ ] Documentation read and understood

---

## 🎉 Success!

You now have a **complete, professional portfolio website** that:

- ✅ Showcases your projects
- ✅ Displays your skills
- ✅ Accepts contact messages
- ✅ Is fully responsive
- ✅ Is production-ready
- ✅ Can be deployed anywhere

**This is professional-grade work that will impress any interviewer!**

---

## 🚀 Next Steps

1. ✅ Get it running (you just did this!)
2. 🎨 Customize with your info
3. 📝 Add your real projects
4. 🚀 Deploy to production
5. 📊 Add analytics
6. 🔐 Add admin login (advanced)

---

**Questions? Check the documentation files or review the code comments!**

**Happy coding! 🎉**
