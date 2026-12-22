import { Download } from 'lucide-react'
import { siteData } from '../data/siteData'
import { useProfile } from '../hooks/useProfile'

export default function ResumeLink({ className = 'btn', children = 'Download resume', icon = true }) {
  const { resume } = useProfile()
  if (!resume) return null
  return (
    <a href={resume} download={siteData.resumeFileName} className={className}>
      {icon && <Download size={18} aria-hidden="true" />} {children}
    </a>
  )
}
