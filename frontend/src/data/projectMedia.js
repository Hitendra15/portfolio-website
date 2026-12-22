// Screenshots shown on project cards, keyed by GitHub repository name.
// Projects without an entry fall back to their initials.
const screenshots = {
  'realtime-helpdesk': { src: '/projects/realtime-helpdesk.webp', alt: 'Helpdesk admin dashboard with ticket totals and recent tickets' },
  'itdigitech-learning-platform': { src: '/projects/itdigitech-learning-platform.webp', alt: 'Learning platform homepage' },
  'trello-clone-api': { src: '/projects/trello-clone-api.webp', alt: 'Kanban board with cards grouped into lists' },
  ecommerce: { src: '/projects/ecommerce.webp', alt: 'Online shop product listing with filters' },
  'cv-generator': { src: '/projects/cv-generator.webp', alt: 'Preview of a generated CV' },
  'macro-tracker': { src: '/projects/macro-tracker.webp', alt: 'Nutrition dashboard with daily totals' },
}

/** Remove tracking parameters such as ?utm_source=... from a link. */
export function cleanUrl(url) {
  if (!url) return ''
  try {
    const parsed = new URL(url)
    for (const key of [...parsed.searchParams.keys()]) {
      if (key.startsWith('utm_')) parsed.searchParams.delete(key)
    }
    return parsed.toString()
  } catch {
    return url
  }
}

// Short feature lists shown on the Projects page, taken from each repository's README.
const highlights = {
  'realtime-helpdesk': ['Customer, agent and admin roles with JWT authentication', 'Live chat with read receipts over WebSockets', 'Asynchronous email with Celery, plus API throttling and automated tests'],
  'itdigitech-learning-platform': ['Courses, timed tests, progress tracking and PDF certificates', 'Razorpay payments with webhook signature checks', 'Admin console, live support chat and in-browser code lab'],
  'trello-clone-api': ['Boards, lists and cards with drag-and-drop', 'Ownership-based permissions, search, filtering and pagination', 'Deployed on Render with Swagger API documentation'],
  'macro-tracker': ['Meal logging without page reloads using AJAX', 'Weekly nutrition charts with Chart.js', 'Daily calorie and macronutrient goals'],
  'django-auth-api': ['Custom user model with email login', 'JWT authentication and protected endpoints', 'Password change and email-based password reset'],
}

const repoName = (githubUrl) => cleanUrl(githubUrl).replace(/\/+$/, '').split('/').pop()

export const screenshotFor = (githubUrl) => screenshots[repoName(githubUrl)] || null

export const highlightsFor = (githubUrl) => highlights[repoName(githubUrl)] || []
