# 🚀 MongoDB Atlas Setup (5 Minutes)

## Step 1: Create Free MongoDB Atlas Account

1. Go to: https://www.mongodb.com/cloud/atlas
2. Click **"Start Free"** or **"Try Free"**
3. Fill in your email and create an account
4. Verify your email

## Step 2: Create a Cluster

1. After login, click **"Create a Project"**
2. Name it: `portfolio` → Click **Create Project**
3. Click **"Create a Deployment"**
4. Choose **FREE tier** (M0) - It's free forever!
5. Select your region (closest to you)
6. Click **Create Deployment** and wait 1-2 minutes

## Step 3: Create Database User

1. Go to **Database Access** (left menu)
2. Click **"Add New Database User"**
3. **Username:** `portfolio_user`
4. **Password:** Create a strong password (copy it!)
5. **Click "Add User"**

## Step 4: Whitelist Your IP

1. Go to **Network Access** (left menu)
2. Click **"Add IP Address"**
3. Click **"Allow access from anywhere"** (for development)
4. Click **Confirm**

## Step 5: Get Connection String

1. Go back to **Databases** (or Deployments)
2. Click your cluster → **Connect** button
3. Choose **"Connect your application"**
4. Select **Node.js** and copy the connection string
5. It will look like:

```
mongodb+srv://portfolio_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/portfolio?retryWrites=true&w=majority
```

## Step 6: Update Your .env File

**Replace `YOUR_PASSWORD` with the actual password you created!**

Edit: `backend\.env`

```
PORT=5000
MONGODB_URI=mongodb+srv://portfolio_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/portfolio?retryWrites=true&w=majority
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key_here
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
FRONTEND_URL=http://localhost:3000
```

## Step 7: Test Connection

Run this in backend folder:

```powershell
npm start
```

You should see:

```
✅ Server running on port 5000
MongoDB connected: cluster0...
```

---

## ✨ That's It! You're Connected!

Once you see "MongoDB connected" message, you're ready to go.

Your database is FREE forever on MongoDB Atlas! 🎉

---

## Troubleshooting

### Still getting connection error?

1. Check the password is correct (no spaces, special chars properly escaped)
2. Verify IP is whitelisted
3. Try waiting 5 minutes for changes to propagate
4. Check your internet connection

### Connection string has special characters?

If your password has `@` or `!`, encode them:

- `@` → `%40`
- `!` → `%21`
- `:` → `%3A`

Example: `password!@123` → `password%21%40123`
