import { apiGet, apiPost } from './api'
import { siteData } from '../data/siteData'

// DRF returns a plain list, or { results: [...] } if pagination is enabled later.
const toList = (data) => (Array.isArray(data) ? data : data?.results ?? [])

function formatMonth(isoDate) {
  const [year, month] = isoDate.split('-').map(Number)
  return new Date(Date.UTC(year, month - 1, 1)).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

/** Remove tracking parameters such as ?utm_source=... from a link. */
function cleanUrl(url) {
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

const repoName = (url) => cleanUrl(url).replace(/\/+$/, '').split('/').pop()

function mapProject(project) {
  const href = cleanUrl(project.github_url)
  // Until a project has its own image or highlights in the admin, use the bundled ones.
  const bundled = href ? siteData.projects.find((item) => repoName(item.href) === repoName(href)) : undefined

  return {
    name: project.name,
    category: project.category,
    description: project.description,
    stack: project.technologies || [],
    highlights: project.highlights?.length ? project.highlights : bundled?.highlights || [],
    image: project.image_url || bundled?.image || '',
    href,
    liveHref: cleanUrl(project.live_url),
    featured: project.featured,
  }
}

function mapProfile(data) {
  if (!data?.name) return null
  return {
    name: data.name,
    role: data.role,
    experience: data.experience,
    summary: data.summary,
    about: data.about,
    availability: data.availability,
    location: data.location,
    email: data.email,
    phone: data.phone,
    github: data.github_url,
    linkedin: data.linkedin_url,
    photo: data.photo_url,
    resume: data.resume_url,
  }
}

const mapService = (service, index) => ({
  number: String(index + 1).padStart(2, '0'),
  title: service.title,
  description: service.description,
  tags: service.technologies || [],
  icon: service.icon,
})

const mapSkillGroup = (group) => ({ title: group.title, items: group.skills || [] })

const mapExperience = (job) => ({
  company: job.company,
  role: job.role,
  location: job.location,
  period: `${formatMonth(job.start_date)} – ${
    job.is_current || !job.end_date ? 'Present' : formatMonth(job.end_date)
  }`,
  description: job.description,
  highlights: job.highlights || [],
  stack: job.technologies || [],
})

const mapEducation = (item) => ({
  degree: item.degree,
  institute: item.institute,
  period: `${item.start_year} – ${item.end_year}`,
})

// ---- GET endpoints (each takes an AbortSignal so React can cancel them) ----

export const fetchProjects = (signal) =>
  apiGet('/projects/', signal).then((data) => toList(data).map(mapProject))

export const fetchProfile = (signal) => apiGet('/profile/', signal).then(mapProfile)

export const fetchServices = (signal) =>
  apiGet('/services/', signal).then((data) => toList(data).map(mapService))

export const fetchSkills = (signal) =>
  apiGet('/skills/', signal).then((data) => toList(data).map(mapSkillGroup))

export const fetchExperience = (signal) =>
  apiGet('/experience/', signal).then((data) => toList(data).map(mapExperience))

// The API returns a list; the UI shows the most recent entry.
export const fetchEducation = (signal) =>
  apiGet('/education/', signal).then((data) => {
    const first = toList(data)[0]
    return first ? mapEducation(first) : null
  })

// ---- POST ----

export const sendContactMessage = ({ name, email, subject, message }) =>
  apiPost('/contact/', {
    name: name.trim(),
    email: email.trim(),
    subject: subject.trim(),
    message: message.trim(),
  })
