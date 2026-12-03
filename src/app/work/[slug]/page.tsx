import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetailTemplate } from "@/components/templates/ProjectDetailTemplate";
import { getProjectBySlug, projectsData } from "@/data/projects";
import { siteConfig } from "@/lib/env";

export async function generateStaticParams() {
  return projectsData.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: `${project.title} (${project.label})`,
    description: project.overview.slice(0, 155),
    alternates: { canonical: `${siteConfig.url}/work/${project.slug}` },
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const audioFileExists = fs.existsSync(
    path.join(process.cwd(), "public", "demo", "voice-demo.mp3")
  );

  return (
    <ProjectDetailTemplate project={project} hasAudioFile={audioFileExists} />
  );
}
