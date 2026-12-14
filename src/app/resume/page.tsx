import type { Metadata } from 'next'
import { ResumeContent } from './ResumeContent'

export const metadata: Metadata = {
  title: 'Resume',
}

export default function ResumePage() {
  return <ResumeContent />
}
