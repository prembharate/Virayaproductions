# Viraya Django Project

A Django web application with SQLite database, ready for development and production.

## Features

- Django 5.2.7 framework
- SQLite database
- Template-based rendering
- Static file management
- URL routing and views
- Responsive design
- Admin panel access

## Project Structure

```
viraya/
├── manage.py                 # Django management script
├── requirements.txt          # Python dependencies
├── db.sqlite3               # SQLite database (created after migrations)
├── templates/               # HTML templates
│   ├── base.html           # Base template
│   └── main/               # App-specific templates
│       ├── home.html
│       └── about.html
├── static/                  # Static files (CSS, JS, images)
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── main.js
├── main/                    # Django app
│   ├── models.py
│   ├── views.py
│   ├── urls.py
│   └── admin.py
├── viraya/                  # Project settings
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
└── venv/                    # Virtual environment
```

## Setup Instructions

### 1. Activate Virtual Environment
```bash
# Windows
venv\Scripts\activate

# Linux/Mac
source venv/bin/activate
```

### 2. Install Dependencies
```bash
pip install -r requirements.txt
```

### 3. Run Migrations
```bash
python manage.py migrate
```

### 4. Create Superuser (Optional)
```bash
python manage.py createsuperuser
```

### 5. Run Development Server
```bash
python manage.py runserver
```

The website will be available at: http://127.0.0.1:8000/

## Admin Panel

Access the Django admin panel at: http://127.0.0.1:8000/admin/

- Username: admin
- Password: admin123

## Available URLs

- `/` - Home page
- `/about/` - About page
- `/admin/` - Admin panel

## Development

### Adding New Models
1. Define models in `main/models.py`
2. Create migrations: `python manage.py makemigrations`
3. Apply migrations: `python manage.py migrate`
4. Register models in `main/admin.py`

### Adding New Views
1. Create view functions in `main/views.py`
2. Add URL patterns in `main/urls.py`
3. Create templates in `templates/main/`

### Static Files
- CSS files go in `static/css/`
- JavaScript files go in `static/js/`
- Images go in `static/img/`

## Production Deployment

For production deployment:

1. Set `DEBUG = False` in `settings.py`
2. Configure `ALLOWED_HOSTS`
3. Set up a production database (PostgreSQL recommended)
4. Configure static file serving
5. Set up environment variables for sensitive data

## Database

The project uses SQLite by default, which is perfect for development. For production, consider switching to PostgreSQL or MySQL.

## Next Steps

You can now:
- Add your models to `main/models.py`
- Create new views and templates
- Customize the styling in `static/css/style.css`
- Add new functionality as needed

The basic Django structure is ready for your specific requirements!
