#!/usr/bin/env python
"""
Deployment script for Viraya Productions on virayaproductions.co.in
"""
import os
import subprocess
import sys

def run_command(command):
    """Run a command and return the result"""
    try:
        result = subprocess.run(command, shell=True, check=True, capture_output=True, text=True)
        print(f"✅ {command}")
        return result.stdout
    except subprocess.CalledProcessError as e:
        print(f"❌ Error running: {command}")
        print(f"Error: {e.stderr}")
        return None

def deploy_for_godaddy():
    """Deploy the Django application for GoDaddy domain"""
    print("🚀 Starting deployment for virayaproductions.co.in...")
    
    # 1. Install production requirements
    print("\n📦 Installing production requirements...")
    run_command("pip install -r requirements-prod.txt")
    
    # 2. Collect static files
    print("\n📁 Collecting static files...")
    run_command("python manage.py collectstatic --noinput")
    
    # 3. Run database migrations
    print("\n🗄️ Running database migrations...")
    run_command("python manage.py migrate")
    
    # 4. Test the application
    print("\n🧪 Testing application...")
    run_command("python manage.py check --deploy")
    
    print("\n✅ Deployment preparation completed!")
    print("\n🌐 Your website is ready for virayaproductions.co.in!")
    print("\n📋 Next steps for GoDaddy deployment:")
    print("1. Choose hosting platform (Railway recommended)")
    print("2. Push code to GitHub repository")
    print("3. Connect hosting platform to GitHub")
    print("4. Add custom domain: virayaproductions.co.in")
    print("5. Update GoDaddy DNS settings")
    print("6. Your site will be live!")
    
    print("\n🎯 RECOMMENDED: Use Railway.app for easiest deployment")
    print("   - Free tier available")
    print("   - Automatic SSL certificate")
    print("   - Easy custom domain setup")

if __name__ == "__main__":
    deploy_for_godaddy()
