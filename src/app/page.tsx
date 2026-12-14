'use client'

import { useEffect } from 'react'
import { Image } from '@nextui-org/react'
import { ArrowRight, Lock } from 'lucide-react'
import { Link } from 'next-view-transitions'
import type { Project } from './data/profile'
import HeroScene from './components/HeroScene'
import { useLanguage } from './i18n/LanguageContext'

function ProjectCard({ project }: { project: Project }) {
  const { t } = useLanguage()
  const isLocked = !project.demo && !project.repo
  const hasCaseStudy = Boolean(project.caseStudy)
  const cardClassName = 'group flex flex-col gap-4'

  const content = (
    <>
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-800/60">
        <Image
          alt={t.home.projectScreenshotAlt(project.name)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          src={project.image}
          radius="none"
          width="100%"
          removeWrapper
        />
        {isLocked && (
          <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-zinc-900/80">
            <Lock size={14} className="text-white" />
          </span>
        )}
        {hasCaseStudy && (
          <span className="absolute left-4 top-4 rounded-full bg-zinc-900/80 px-3 py-1 text-xs font-semibold text-white">
            {t.home.caseStudyBadge}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="font-bold text-xl text-zinc-900 dark:text-white group-hover:text-green-500 transition-colors">
          {project.name}
        </h3>
        <p className="text-sm font-semibold text-zinc-400 dark:text-zinc-500">
          {project.tech.slice(0, 3).join(' · ')}
          {project.year ? ` · ${project.year}` : ''}
        </p>
        <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
          {project.tagline}
        </p>
        {hasCaseStudy && (
          <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-green-600 dark:text-green-400">
            {t.home.readCaseStudy}
            <ArrowRight
              size={14}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
            />
          </span>
        )}
      </div>
    </>
  )

  // Com estudo de caso o card abre a página interna; sem, vai direto para o link externo
  if (hasCaseStudy) {
    return (
      <Link href={`/work/${project.slug}`} className={cardClassName}>
        {content}
      </Link>
    )
  }

  return (
    <a
      href={project.demo || project.repo || '#'}
      target="_blank"
      rel="noopener noreferrer"
      className={cardClassName}
    >
      {content}
    </a>
  )
}

export default function WorkPage() {
  const { content, t } = useLanguage()
  const { profile, projects, socials } = content
  const github = socials.find((s) => s.icon === 'Github')
  const linkedin = socials.find((s) => s.icon === 'Linkedin')

  useEffect(() => {
    document.title = `${profile.name} | ${profile.role}`
  }, [profile.name, profile.role])

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="w-full bg-white dark:bg-zinc-950 px-6 py-20 sm:py-32">
        <div className="mx-auto flex w-full max-w-[1100px] flex-col-reverse items-center gap-12 sm:flex-row sm:justify-between">
          <div className="flex flex-col gap-5 max-w-xl">
            <h1 className="font-bold text-[2.5rem] leading-tight text-zinc-900 dark:text-white sm:text-[3.2rem]">
              {t.home.heroGreetingPrefix}
              <span className="text-green-500">{t.home.heroRoleHighlight}</span>
              {t.home.heroGreetingSuffix}
            </h1>

            <div className="flex flex-col gap-1.5 text-base text-zinc-500 dark:text-zinc-400">
              <p>
                {t.home.heroRoleCurrentPrefix}
                <span className="font-semibold text-zinc-900 dark:text-white">
                  Hub Crédito
                </span>
                {t.home.heroRoleExPrefix}
                <span className="font-semibold text-zinc-900 dark:text-white">
                  UseRH
                </span>
                {t.home.heroRoleAnd}
                <span className="font-semibold text-zinc-900 dark:text-white">
                  Growth Venture
                </span>
              </p>
              <p>{t.home.heroArchitectureLine}</p>
              <p>
                {t.home.heroPostgradPrefix}
                <span className="font-semibold text-zinc-900 dark:text-white">
                  {t.home.heroPostgradHighlight}
                </span>
              </p>
            </div>

            <div className="flex gap-5 pt-2 text-sm font-semibold">
              {linkedin && (
                <a
                  href={linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
              )}
              {github && (
                <a
                  href={github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
                >
                  GitHub
                </a>
              )}
            </div>
          </div>

          <div className="shrink-0">
            <HeroScene />
          </div>
        </div>
      </section>

      {/* Projetos - Grid 2 colunas */}
      <section className="w-full bg-white dark:bg-zinc-950 px-6 pb-20 sm:pb-28">
        <div className="mx-auto flex w-full max-w-[1100px] flex-col gap-12">
          <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>

          {github && (
            <a
              href={github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              {t.home.viewAllOnGithub}
            </a>
          )}
        </div>
      </section>
    </div>
  )
}
