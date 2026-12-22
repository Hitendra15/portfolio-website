import { screenshotFor } from './projectMedia'

export const siteData = {
  resume: '/resume.pdf',
  resumeFileName: 'Hitendra_Marathe_Resume.pdf',
  name: 'Hitendra Marathe',
  role: 'Python Backend Developer',
  location: 'Pune, Maharashtra, India',
  email: 'hitendramarathe45@gmail.com',
  phone: '917972771809',
  github: 'https://github.com/Hitendra15',
  linkedin: 'https://www.linkedin.com/in/hitendra-marathe-98599722b/',
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Projects', href: '/projects' },
    { label: 'Experience', href: '/experience' },
    { label: 'Contact', href: '/contact' },
  ],
  services: [
    { number: '01', title: 'Backend Development', description: 'Build maintainable server-side applications, business logic and database-driven systems for real business needs.', tags: ['Python', 'Django', 'PostgreSQL'], icon: 'server' },
    { number: '02', title: 'API Development', description: 'Design and develop well-structured APIs with authentication, permissions, validation and clear documentation.', tags: ['Django REST Framework', 'JWT', 'OpenAPI'], icon: 'braces' },
    {
      number: '03',
      title: 'Business Web Applications',
      description: 'Develop scalable business applications with structured backend logic, database management and role-based access control.',
      tags: ['Python', 'Django', 'PostgreSQL'],
      icon: 'layout'
    },
    { number: '04', title: 'Background & Real-time Systems', description: 'Handle asynchronous work and real-time communication for applications that need more than standard requests.', tags: ['Celery', 'Channels', 'WebSockets'], icon: 'workflow' },
  ],
  projects: [
    { name: "Real-Time Customer Support & Helpdesk System", category: "Full Stack Development", description: "A real-time customer support platform built with Django, featuring ticket management, role-based access, live chat, WebSocket notifications, and asynchronous email processing.", detail: "The Real-Time Customer Support & Helpdesk System is a full-stack web application designed to streamline customer support operations. It enables customers to create and track support tickets while support agents can manage, assign, and resolve requests through a centralized platform.\n\nThe application implements role-based access control for Customers, Support Agents, and Administrators. It includes ticket categorization, priority management, status tracking, activity history, and attachment handling.\n\nDjango Channels and WebSockets power real-time conversations and notifications, while Celery handles asynchronous email notifications. PostgreSQL is used for persistent data storage, and Django REST Framework provides API functionality.", stack: ["Python", "Django", "Django REST Framework", "PostgreSQL", "Django Channels", "WebSockets", "Celery", "Redis", "JavaScript", "jQuery", "Bootstrap"], href: "https://github.com/Hitendra15/realtime-helpdesk", liveHref: "", label: "View repository", mark: "RC", image: screenshotFor("https://github.com/Hitendra15/realtime-helpdesk") },
    { name: "ITDigiTech Learning Management Platform", category: "Full Stack Development", description: "A full-stack learning management platform featuring course management, assessments, payment integration, real-time communication, and background task processing.", detail: "ITDigiTech is a learning management platform designed to provide an integrated online learning experience.\n\nThe platform includes course and lesson management, assessments, payment integration using Razorpay, and administrative management functionality.\n\nThe backend is developed using Django and Django REST Framework, with PostgreSQL for data persistence. Celery handles asynchronous background processing, while Django Channels and WebSockets support real-time communication and notifications.\n\nThe project demonstrates full-stack application development, payment workflows, background processing, and real-time backend architecture.", stack: ["Python", "Django", "Django REST Framework", "PostgreSQL", "Celery", "Django Channels", "WebSockets", "Redis", "React", "JavaScript", "Razorpay"], href: "https://github.com/Hitendra15/itdigitech-learning-platform", liveHref: "https://itdigitech.vercel.app/", label: "View repository", mark: "IL", image: screenshotFor("https://github.com/Hitendra15/itdigitech-learning-platform") },
    { name: "Trello Clone API", category: "Backend Development", description: "A task management backend API inspired by Trello, featuring board, list, and task management with JWT authentication and permission-based access control.", detail: "Trello Clone API is a backend application developed using Django REST Framework to manage tasks through boards, lists, and tasks.\n\nThe application provides CRUD operations, JWT-based authentication, ownership-based permissions, and custom API actions. It also supports searching, filtering, ordering, and pagination to make task management more efficient.\n\nThe project demonstrates backend API architecture, authentication, authorization, database relationships, and API documentation using Swagger/OpenAPI.", stack: ["Python", "Django", "Django REST Framework", "PostgreSQL", "JWT", "Swagger", "OpenAPI"], href: "https://github.com/Hitendra15/trello-clone-api", liveHref: "https://trello-clone-frontend-wx9o.onrender.com/login", label: "View repository", mark: "TC", image: screenshotFor("https://github.com/Hitendra15/trello-clone-api") },
    { name: "E-Commerce Application", category: "Full Stack Development", description: "A Django-based e-commerce application featuring product management, shopping cart functionality, and an online checkout workflow.", detail: "The E-Commerce Application is a web-based shopping platform developed using Django.\n\nIt provides product management functionality and shopping workflows, including cart management and checkout.\n\nThe application demonstrates Django-based web development, database operations, backend business logic, and integration between frontend interfaces and backend functionality.", stack: ["Python", "Django", "HTML", "CSS", "JavaScript", "Bootstrap"], href: "https://github.com/Hitendra15/ecommerce", liveHref: "", label: "View repository", mark: "EA", image: screenshotFor("https://github.com/Hitendra15/ecommerce") },
    { name: "Online CV Generator", category: "Full Stack Development", description: "A web-based CV generation application that allows users to create professional resumes and export them as PDF documents.", detail: "CV Generator is a Django-based web application designed to simplify the resume creation process.\n\nThe application allows users to enter their professional information and generate structured CV documents with PDF export functionality.\n\nThe project demonstrates Django form handling, dynamic document generation, backend processing, and PDF generation workflows.", stack: ["Python", "Django", "HTML", "CSS", "JavaScript", "Bootstrap", "PDF Generation"], href: "https://github.com/Hitendra15/cv-generator", liveHref: "", label: "View repository", mark: "OC", image: screenshotFor("https://github.com/Hitendra15/cv-generator") },
    { name: "Macro Tracker", category: "Full Stack Development", description: "A nutrition tracking application for recording meals, monitoring macronutrients, and visualizing nutritional data through interactive dashboards.", detail: "Macro Tracker is a web application designed to help users track their daily nutritional intake and monitor macronutrients.\n\nThe application provides meal logging functionality, nutritional data management, and interactive dashboards to visualize macronutrient information.\n\nBuilt with Django and PostgreSQL, the application uses AJAX for asynchronous frontend interactions and Chart.js for visual representation of nutritional analytics.\n\nThe project demonstrates database-driven application development, dynamic frontend interactions, and data visualization.", stack: ["Python", "Django", "PostgreSQL", "JavaScript", "jQuery", "AJAX", "Chart.js", "HTML", "CSS", "Bootstrap"], href: "https://github.com/Hitendra15/macro-tracker", liveHref: "", label: "View repository", mark: "MT", image: screenshotFor("https://github.com/Hitendra15/macro-tracker") },
    { name: "Django Authentication API", category: "Backend Development", description: "A secure authentication API built with Django REST Framework, featuring custom user management, JWT authentication, and password reset functionality.", detail: "Django Authentication API is a backend project focused on implementing secure user authentication and account management.\n\nThe application uses a custom Django user model with email-based authentication and JSON Web Tokens for access and refresh token management.\n\nIt also includes user registration, login, password reset functionality, and protected API endpoints. The project demonstrates authentication workflows, token management, and secure backend development practices.", stack: ["Python", "Django", "Django REST Framework", "SimpleJWT", "PostgreSQL"], href: "https://github.com/Hitendra15/django-auth-api", liveHref: "", label: "View repository", mark: "DA", image: screenshotFor("https://github.com/Hitendra15/django-auth-api") },
  ],
  experience: [
    { company: 'Chat360', role: 'Backend Developer · Django / Python', period: 'May 2024 – Present', location: 'Pune, India', description: 'Working on a Django-based Vendor Management System with PostgreSQL and Celery, supporting operational workflows across vendor payments, fuel, assets and finance.', highlights: ['Designed and implemented the complete Pre-Booking module: workflow, database design, validations and business logic', 'Build modules for vendor payments, fuel management, asset management and finance workflows', 'Run scheduled and background jobs with Celery and Celery Beat', 'Work with cross-functional teams and deploy through GitLab workflows'], stack: ['Python', 'Django', 'PostgreSQL', 'Celery', 'GitLab'] },
    { company: 'Narola Infotech Solutions LLP', role: 'Software Engineer · PHP', period: 'February 2023 – May 2024', location: 'Surat, India', description: 'Worked on web application development using PHP, CodeIgniter 3 and Laravel, including a service marketplace-style product.', highlights: ['Developed backend modules and user workflows for Radds, a service-booking marketplace', 'Developed an e-commerce site for an international client with cart, order processing and Stripe payments', 'Built an internal Laravel task management app with assignment, status tracking and reporting'], stack: ['PHP', 'CodeIgniter 3', 'Laravel', 'MySQL', 'JavaScript'] },
  ],
  skills: [
    {
      title: 'Backend Development',
      items: ['Python', 'Django', 'Django REST Framework', 'PHP', 'Laravel', 'CodeIgniter']
    },
    {
      title: 'Database & Processing',
      items: ['PostgreSQL', 'MySQL', 'Celery']
    },
    {
      title: 'Real-time & Tools',
      items: ['Django Channels', 'WebSockets', 'Git', 'GitHub', 'GitLab', 'Docker', 'Linux', 'Postman']
    },
    {
      title: 'Frontend Fundamentals',
      items: ['JavaScript', 'React', 'jQuery', 'HTML', 'CSS', 'Bootstrap']
    },
  ],
  education: { degree: 'Master of Computer Applications (MCA)', institute: 'K. K. Wagh College of Engineering Education and Research', period: '2021 – 2023' },
}
