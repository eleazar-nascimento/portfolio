import type { Metadata } from 'next'
import { PlayContent } from './PlayContent'

export const metadata: Metadata = {
  title: 'Play',
}

export default function PlayPage() {
  return <PlayContent />
}
