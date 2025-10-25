#!/usr/bin/env python
"""
Deployment script for Viraya Productions Django application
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

def deploy():
    """Deploy the Django application"""
    print("🚀 Starting deployment process...")
    
    # 1. Install production requirements
    print("\n📦 Installing production requirements...")
    run_command("pip install -r requirements-prod.txt")
    
    # 2. Collect static files
    print("\n📁 Collecting static files...")
    run_command("python manage.py collectstatic --noinput")
    
    # 3. Run database migrations
    print("\n🗄️ Running database migrations...")
    run_command("python manage.py migrate")
    
    # 4. Create superuser (optional)
    print("\n👤 Creating superuser...")
    print("You can create a superuser manually with: python manage.py createsuperuser")
    
    print("\n✅ Deployment completed!")
    print("\n🌐 Your website is ready for hosting!")
    print("📋 Next steps:")
    print("1. Update ALLOWED_HOSTS in settings.py with your domain")
    print("2. Set up your web server (Nginx/Apache)")
    print("3. Configure your domain DNS")
    print("4. Set up SSL certificate")

if __name__ == "__main__":
    deploy()
