import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { projects } from '../../data/profile'
import { CaseStudyContent } from './CaseStudyContent'

type CaseStudyPageProps = {
  params: { slug: string }
}

/** Só projetos com estudo de caso ganham página própria */
const caseStudyProjects = projects.filter((project) => project.caseStudy)

export function generateStaticParams() {
  return caseStudyProjects.map((project) => ({ slug: project.slug }))
}

export function generateMetadata({ params }: CaseStudyPageProps): Metadata {
  const project = caseStudyProjects.find((item) => item.slug === params.slug)

  if (!project?.caseStudy) return {}

  return {
    title: project.caseStudy.title,
    description: project.caseStudy.subtitle,
    openGraph: {
      title: project.caseStudy.title,
      description: project.caseStudy.subtitle,
      images: [{ url: project.image }],
    },
  }
}

export default function CaseStudyPage({ params }: CaseStudyPageProps) {
  const project = caseStudyProjects.find((item) => item.slug === params.slug)

  if (!project?.caseStudy) notFound()

  return <CaseStudyContent slug={params.slug} />
}
