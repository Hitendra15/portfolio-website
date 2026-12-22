"""
Load the portfolio content (profile, projects, services, skills, experience, education)
into the database so the React frontend has real data to show.

Usage:
    python manage.py seed_portfolio

Safe to run more than once: existing rows are not duplicated.
Running it again replaces any admin edits to the same rows with the content below.
You can also edit everything later from the Django admin (/admin/).
"""
from datetime import date

from django.core.management.base import BaseCommand
from django.db import transaction

from apps.portfolio.models import (
    Education,
    Experience,
    Project,
    Service,
    SiteProfile,
    Skill,
    SkillCategory,
)

PROFILE = {'name': 'Hitendra Marathe',
 'role': 'Python Django Backend Developer',
 'experience': '4 years',
 'summary': 'I specialise in Django, Django REST Framework, real-time applications and scalable backend '
            'systems.',
 'about': 'I started as a PHP developer at Narola Infotech Solutions, building business applications with '
          'CodeIgniter 3 and Laravel. That gave me a practical understanding of application workflows, '
          'relational databases and delivering features against real requirements.\n'
          '\n'
          'At Chat360 I work on a Django-based Vendor Management System used for day-to-day operations: '
          'vendor payments, fuel, assets, finance and General Manager workflows, backed by PostgreSQL and '
          'Celery.\n'
          '\n'
          'I begin with the workflow, not the code: who uses it, what the rules are and which records have '
          'to stay correct. From there I plan the data model, keep business rules and permissions in the '
          'backend, and move slow or scheduled work into background tasks.',
 'availability': 'Open to Python and Django backend roles',
 'location': 'Pune, Maharashtra, India',
 'email': 'hitendramarathe45@gmail.com',
 'phone': '917972771809',
 'github_url': 'https://github.com/Hitendra15',
 'linkedin_url': 'https://www.linkedin.com/in/hitendra-marathe-98599722b/',
 'photo_url': '/hitendra-marathe-portrait.webp',
 'resume_url': '/resume.pdf'}

PROJECTS = [{'slug': 'real-time-customer-support-helpdesk-system',
  'name': 'Real-Time Customer Support & Helpdesk System',
  'category': 'Full Stack Development',
  'description': 'A real-time customer support platform built with Django, featuring ticket management, '
                 'role-based access, live chat, WebSocket notifications, and asynchronous email processing.',
  'detail': 'The Real-Time Customer Support & Helpdesk System is a full-stack web application designed to '
            'streamline customer support operations. It enables customers to create and track support '
            'tickets while support agents can manage, assign, and resolve requests through a centralized '
            'platform.\n'
            '\n'
            'The application implements role-based access control for Customers, Support Agents, and '
            'Administrators. It includes ticket categorization, priority management, status tracking, '
            'activity history, and attachment handling.\n'
            '\n'
            'Django Channels and WebSockets power real-time conversations and notifications, while Celery '
            'handles asynchronous email notifications. PostgreSQL is used for persistent data storage, and '
            'Django REST Framework provides API functionality.',
  'technologies': ['Python',
                   'Django',
                   'Django REST Framework',
                   'PostgreSQL',
                   'Django Channels',
                   'WebSockets',
                   'Celery',
                   'Redis',
                   'JavaScript',
                   'jQuery',
                   'Bootstrap'],
  'github_url': 'https://github.com/Hitendra15/realtime-helpdesk',
  'live_url': '',
  'image_url': '/projects/realtime-helpdesk.webp',
  'highlights': ['Customer, agent and admin roles with JWT authentication',
                 'Live chat with read receipts over WebSockets',
                 'Asynchronous email with Celery, plus API throttling and automated tests'],
  'featured': True},
 {'slug': 'itdigitech-learning-management-platform',
  'name': 'ITDigiTech Learning Management Platform',
  'category': 'Full Stack Development',
  'description': 'A full-stack learning management platform featuring course management, assessments, '
                 'payment integration, real-time communication, and background task processing.',
  'detail': 'ITDigiTech is a learning management platform designed to provide an integrated online learning '
            'experience.\n'
            '\n'
            'The platform includes course and lesson management, assessments, payment integration using '
            'Razorpay, and administrative management functionality.\n'
            '\n'
            'The backend is developed using Django and Django REST Framework, with PostgreSQL for data '
            'persistence. Celery handles asynchronous background processing, while Django Channels and '
            'WebSockets support real-time communication and notifications.\n'
            '\n'
            'The project demonstrates full-stack application development, payment workflows, background '
            'processing, and real-time backend architecture.',
  'technologies': ['Python',
                   'Django',
                   'Django REST Framework',
                   'PostgreSQL',
                   'Celery',
                   'Django Channels',
                   'WebSockets',
                   'Redis',
                   'React',
                   'JavaScript',
                   'Razorpay'],
  'github_url': 'https://github.com/Hitendra15/itdigitech-learning-platform',
  'live_url': 'https://itdigitech.vercel.app/',
  'image_url': '/projects/itdigitech-learning-platform.webp',
  'highlights': ['Courses, timed tests, progress tracking and PDF certificates',
                 'Razorpay payments with webhook signature checks',
                 'Admin console, live support chat and in-browser code lab'],
  'featured': True},
 {'slug': 'trello-clone-api',
  'name': 'Trello Clone API',
  'category': 'Backend Development',
  'description': 'A task management backend API inspired by Trello, featuring board, list, and task '
                 'management with JWT authentication and permission-based access control.',
  'detail': 'Trello Clone API is a backend application developed using Django REST Framework to manage tasks '
            'through boards, lists, and tasks.\n'
            '\n'
            'The application provides CRUD operations, JWT-based authentication, ownership-based '
            'permissions, and custom API actions. It also supports searching, filtering, ordering, and '
            'pagination to make task management more efficient.\n'
            '\n'
            'The project demonstrates backend API architecture, authentication, authorization, database '
            'relationships, and API documentation using Swagger/OpenAPI.',
  'technologies': ['Python', 'Django', 'Django REST Framework', 'PostgreSQL', 'JWT', 'Swagger', 'OpenAPI'],
  'github_url': 'https://github.com/Hitendra15/trello-clone-api',
  'live_url': 'https://trello-clone-frontend-wx9o.onrender.com/login',
  'image_url': '/projects/trello-clone-api.webp',
  'highlights': ['Boards, lists and cards with drag-and-drop',
                 'Ownership-based permissions, search, filtering and pagination',
                 'Deployed on Render with Swagger API documentation'],
  'featured': True},
 {'slug': 'e-commerce-application',
  'name': 'E-Commerce Application',
  'category': 'Full Stack Development',
  'description': 'A Django-based e-commerce application featuring product management, shopping cart '
                 'functionality, and an online checkout workflow.',
  'detail': 'The E-Commerce Application is a web-based shopping platform developed using Django.\n'
            '\n'
            'It provides product management functionality and shopping workflows, including cart management '
            'and checkout.\n'
            '\n'
            'The application demonstrates Django-based web development, database operations, backend '
            'business logic, and integration between frontend interfaces and backend functionality.',
  'technologies': ['Python', 'Django', 'HTML', 'CSS', 'JavaScript', 'Bootstrap'],
  'github_url': 'https://github.com/Hitendra15/ecommerce',
  'live_url': '',
  'image_url': '/projects/ecommerce.webp',
  'highlights': [],
  'featured': True},
 {'slug': 'online-cv-generator',
  'name': 'Online CV Generator',
  'category': 'Full Stack Development',
  'description': 'A web-based CV generation application that allows users to create professional resumes and '
                 'export them as PDF documents.',
  'detail': 'CV Generator is a Django-based web application designed to simplify the resume creation '
            'process.\n'
            '\n'
            'The application allows users to enter their professional information and generate structured CV '
            'documents with PDF export functionality.\n'
            '\n'
            'The project demonstrates Django form handling, dynamic document generation, backend processing, '
            'and PDF generation workflows.',
  'technologies': ['Python', 'Django', 'HTML', 'CSS', 'JavaScript', 'Bootstrap', 'PDF Generation'],
  'github_url': 'https://github.com/Hitendra15/cv-generator',
  'live_url': '',
  'image_url': '/projects/cv-generator.webp',
  'highlights': [],
  'featured': True},
 {'slug': 'macro-tracker',
  'name': 'Macro Tracker',
  'category': 'Full Stack Development',
  'description': 'A nutrition tracking application for recording meals, monitoring macronutrients, and '
                 'visualizing nutritional data through interactive dashboards.',
  'detail': 'Macro Tracker is a web application designed to help users track their daily nutritional intake '
            'and monitor macronutrients.\n'
            '\n'
            'The application provides meal logging functionality, nutritional data management, and '
            'interactive dashboards to visualize macronutrient information.\n'
            '\n'
            'Built with Django and PostgreSQL, the application uses AJAX for asynchronous frontend '
            'interactions and Chart.js for visual representation of nutritional analytics.\n'
            '\n'
            'The project demonstrates database-driven application development, dynamic frontend '
            'interactions, and data visualization.',
  'technologies': ['Python',
                   'Django',
                   'PostgreSQL',
                   'JavaScript',
                   'jQuery',
                   'AJAX',
                   'Chart.js',
                   'HTML',
                   'CSS',
                   'Bootstrap'],
  'github_url': 'https://github.com/Hitendra15/macro-tracker',
  'live_url': '',
  'image_url': '/projects/macro-tracker.webp',
  'highlights': ['Meal logging without page reloads using AJAX',
                 'Weekly nutrition charts with Chart.js',
                 'Daily calorie and macronutrient goals'],
  'featured': True},
 {'slug': 'django-authentication-api',
  'name': 'Django Authentication API',
  'category': 'Backend Development',
  'description': 'A secure authentication API built with Django REST Framework, featuring custom user '
                 'management, JWT authentication, and password reset functionality.',
  'detail': 'Django Authentication API is a backend project focused on implementing secure user '
            'authentication and account management.\n'
            '\n'
            'The application uses a custom Django user model with email-based authentication and JSON Web '
            'Tokens for access and refresh token management.\n'
            '\n'
            'It also includes user registration, login, password reset functionality, and protected API '
            'endpoints. The project demonstrates authentication workflows, token management, and secure '
            'backend development practices.',
  'technologies': ['Python', 'Django', 'Django REST Framework', 'SimpleJWT', 'PostgreSQL'],
  'github_url': 'https://github.com/Hitendra15/django-auth-api',
  'live_url': '',
  'image_url': '',
  'highlights': ['Custom user model with email login',
                 'JWT authentication and protected endpoints',
                 'Password change and email-based password reset'],
  'featured': False}]

SERVICES = [
    {
        "title": "Backend Development",
        "description": "Build maintainable server-side applications, business logic and database-driven systems for real business needs.",
        "technologies": ["Python", "Django", "PostgreSQL"],
        "icon": "server",
    },
    {
        "title": "API Development",
        "description": "Design and develop well-structured APIs with authentication, permissions, validation and clear documentation.",
        "technologies": ["Django REST Framework", "JWT", "OpenAPI"],
        "icon": "braces",
    },
    {
        "title": "Business Web Applications",
        "description": "Develop scalable business applications with structured backend logic, database management and role-based access control.",
        "technologies": ["Python", "Django", "PostgreSQL"],
        "icon": "layout",
    },
    {
        "title": "Background & Real-time Systems",
        "description": "Handle asynchronous work and real-time communication for applications that need more than standard requests.",
        "technologies": ["Celery", "Channels", "WebSockets"],
        "icon": "workflow",
    },
]

SKILLS = [('Backend Development',
  ['Python',
   'Django',
   'Django REST Framework',
   'Django Channels',
   'Celery',
   'PHP',
   'Laravel',
   'CodeIgniter 3']),
 ('Database', ['PostgreSQL', 'MySQL']),
 ('Frontend', ['JavaScript', 'jQuery', 'AJAX', 'HTML5', 'CSS3', 'Bootstrap']),
 ('Tools & Technologies', ['Git', 'GitHub', 'GitLab']),
 ('Deployment', ['Docker', 'Linux', 'AWS'])]

EXPERIENCE = [
    {
        "company": "Chat360",
        "role": "Backend Developer",
        "location": "Pune, India",
        "start_date": date(2024, 5, 1),
        "end_date": None,
        "is_current": True,
        "description": "Backend development on a Django-based Vendor Management System that supports enterprise operations.",
        "highlights": [
            "Build and maintain modules for vendor payments, fuel, assets, finance and General Manager workflows",
            "Designed and implemented the complete Pre-Booking module: workflow, database design, validations and business logic",
            "Integrate PostgreSQL data models with application workflows",
            "Run scheduled and background jobs with Celery and Celery Beat",
            "Work through GitLab-based development and deployment",
        ],
        "technologies": ["Python", "Django", "PostgreSQL", "Celery", "GitLab"],
    },
    {
        "company": "Narola Infotech Solutions LLP",
        "role": "Software Engineer (PHP)",
        "location": "Surat, India",
        "start_date": date(2023, 2, 1),
        "end_date": date(2024, 5, 1),
        "is_current": False,
        "description": "Web application development with PHP, CodeIgniter 3 and Laravel in an Agile team.",
        "highlights": [
            "Developed backend modules and user workflows for Radds, a service-booking marketplace",
            "Developed an e-commerce site for an international client with cart, order processing and Stripe payments",
            "Built an internal Laravel task management app with assignment, status tracking and reporting",
        ],
        "technologies": ["PHP", "CodeIgniter 3", "Laravel", "MySQL", "JavaScript"],
    },
]

EDUCATION = [
    {
        "degree": "Master of Computer Applications (MCA)",
        "institute": "K. K. Wagh College of Engineering Education and Research",
        "start_year": 2021,
        "end_year": 2023,
    },
]


class Command(BaseCommand):
    help = "Seed the database with the portfolio content (idempotent)."

    @transaction.atomic
    def handle(self, *args, **options):
        profile = SiteProfile.objects.first() or SiteProfile()
        for field, value in PROFILE.items():
            setattr(profile, field, value)
        profile.save()

        for order, data in enumerate(PROJECTS, start=1):
            data = dict(data)
            Project.objects.update_or_create(
                slug=data.pop("slug"),
                defaults={**data, "is_active": True, "display_order": order},
            )

        for order, data in enumerate(SERVICES, start=1):
            data = dict(data)
            Service.objects.update_or_create(
                title=data.pop("title"),
                defaults={**data, "is_active": True, "display_order": order},
            )

        for cat_order, (title, names) in enumerate(SKILLS, start=1):
            category, _ = SkillCategory.objects.update_or_create(
                title=title, defaults={"display_order": cat_order}
            )
            for skill_order, name in enumerate(names, start=1):
                Skill.objects.update_or_create(
                    category=category, name=name, defaults={"display_order": skill_order}
                )

        for order, data in enumerate(EXPERIENCE, start=1):
            data = dict(data)
            Experience.objects.update_or_create(
                company=data.pop("company"),
                role=data.pop("role"),
                defaults={**data, "display_order": order},
            )

        for data in EDUCATION:
            data = dict(data)
            Education.objects.update_or_create(
                degree=data.pop("degree"), institute=data.pop("institute"), defaults=data
            )

        self.stdout.write(self.style.SUCCESS(
            f"Seeded {Project.objects.count()} projects, {Service.objects.count()} services, "
            f"{SkillCategory.objects.count()} skill groups, {Experience.objects.count()} experiences, "
            f"{Education.objects.count()} education entries."
        ))
