# 🌐 Viraya Productions - GoDaddy Deployment Guide

## 🎯 Your Domain: virayaproductions.co.in

### 📋 **GoDaddy Hosting Options for Django**

Since GoDaddy doesn't natively support Django, here are your best options:

---

## 🚀 **Option 1: GoDaddy + Railway (RECOMMENDED)**

### **Why This is Best:**
- ✅ **Easiest setup** - Just connect and deploy
- ✅ **Free tier available** - No cost for small sites
- ✅ **Automatic deployments** - Push to GitHub = auto deploy
- ✅ **Custom domain support** - Works with your GoDaddy domain
- ✅ **SSL included** - Free HTTPS certificate

### **Steps:**
1. **Create GitHub Repository:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/virayaproductions.git
   git push -u origin main
   ```

2. **Deploy on Railway:**
   - Go to [railway.app](https://railway.app)
   - Sign up with GitHub
   - Click "Deploy from GitHub repo"
   - Select your virayaproductions repository
   - Railway will auto-detect Django and deploy

3. **Connect Your Domain:**
   - In Railway dashboard, go to "Settings" → "Domains"
   - Add custom domain: `virayaproductions.co.in`
   - Railway will give you DNS settings

4. **Update GoDaddy DNS:**
   - Login to GoDaddy DNS management
   - Add CNAME record: `www` → `your-railway-url.railway.app`
   - Add A record: `@` → Railway IP (provided by Railway)

---

## 🏢 **Option 2: GoDaddy VPS Hosting**

### **If you have GoDaddy VPS:**
- **Linux VPS** with cPanel/Plesk
- **Python support** required
- **SSH access** needed

### **VPS Setup Commands:**
```bash
# Install Python and pip
sudo apt update
sudo apt install python3 python3-pip python3-venv

# Install Django and dependencies
pip3 install -r requirements-prod.txt

# Configure Apache/Nginx
# Set up virtual host
# Configure SSL certificate
```

---

## 🌐 **Option 3: GoDaddy + Heroku**

### **Steps:**
1. **Create Heroku App:**
   ```bash
   # Install Heroku CLI
   heroku create virayaproductions
   ```

2. **Deploy to Heroku:**
   ```bash
   git add .
   git commit -m "Deploy to Heroku"
   git push heroku main
   ```

3. **Add Custom Domain:**
   ```bash
   heroku domains:add virayaproductions.co.in
   heroku domains:add www.virayaproductions.co.in
   ```

4. **Update GoDaddy DNS:**
   - Point to Heroku: `virayaproductions.herokuapp.com`

---

## 🔧 **GoDaddy DNS Configuration**

### **DNS Records to Add:**

```
Type: A Record
Name: @
Value: [Your hosting IP]

Type: CNAME
Name: www
Value: virayaproductions.co.in

Type: CNAME
Name: app
Value: [Your hosting URL]
```

---

## 📁 **Files Ready for Deployment**

Your project now includes:
- ✅ **settings.py** - Configured for virayaproductions.co.in
- ✅ **requirements-prod.txt** - Production dependencies
- ✅ **Procfile** - For Heroku/Railway deployment
- ✅ **wsgi.py** - Web server configuration
- ✅ **deploy.py** - Deployment script

---

## 🎯 **RECOMMENDED: Railway Deployment**

### **Why Railway is Best for You:**
1. **Free tier** - No cost to start
2. **Easy setup** - Just connect GitHub
3. **Automatic SSL** - HTTPS included
4. **Custom domain** - Works with GoDaddy
5. **No server management** - Fully managed

### **Quick Start:**
1. Push your code to GitHub
2. Connect Railway to GitHub
3. Add your domain in Railway
4. Update GoDaddy DNS
5. Your site is live! 🎉

---

## 🆘 **Need Help?**

### **If you choose Railway:**
1. I can help you set up GitHub repository
2. Guide you through Railway deployment
3. Help with DNS configuration

### **If you choose VPS:**
1. I can provide server setup commands
2. Help with Apache/Nginx configuration
3. Guide you through SSL setup

**Which option would you prefer? Railway (easiest) or VPS (more control)?**
