import ProjectDetailClient from '@/components/project-detail-client'
import { projects } from '@/lib/projects-data'

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  return <ProjectDetailClient slug={slug} />
}
