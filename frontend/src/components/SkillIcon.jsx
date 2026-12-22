import { ArrowLeftRight, Braces, Code2, Radio } from 'lucide-react'
import {
  siAmazonwebservices, siBootstrap, siCelery, siCodeigniter, siCss3, siDjango, siDocker, siGit, siGithub, siGitlab,
  siHtml5, siJavascript, siJquery, siLaravel, siLinux, siMysql, siPhp, siPostgresql, siPython, siReact, siRedis,
} from 'simple-icons'

const brands = {
  aws: siAmazonwebservices, bootstrap: siBootstrap, celery: siCelery, codeigniter: siCodeigniter, 'codeigniter 3': siCodeigniter,
  css: siCss3, css3: siCss3, django: siDjango, docker: siDocker, git: siGit, github: siGithub, gitlab: siGitlab,
  html: siHtml5, html5: siHtml5, javascript: siJavascript, jquery: siJquery, laravel: siLaravel, linux: siLinux,
  mysql: siMysql, php: siPhp, postgresql: siPostgresql, python: siPython, react: siReact, redis: siRedis,
}
// Skills without a brand logo. Anything unknown added in the admin gets a code icon.
const generic = { 'django rest framework': Braces, 'django channels': Radio, ajax: ArrowLeftRight }

export default function SkillIcon({ name }) {
  const key = name.toLowerCase()
  const brand = brands[key]
  if (brand) {
    return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true" className="shrink-0 text-accent"><path d={brand.path} /></svg>
  }
  const Icon = generic[key] || Code2
  return <Icon size={20} aria-hidden="true" className="shrink-0 text-accent" />
}
