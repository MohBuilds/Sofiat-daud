"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Project } from "./content";
import { ActionLink, Disclosure, Tag } from "./primitives";

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return <article className={`project-card${featured ? " project-featured" : ""}`} aria-labelledby={`${project.id}-heading`}><figure className="project-visual"><div className="project-image"><Image src={project.image} alt={project.alt} fill sizes={featured ? "(max-width: 760px) 100vw, 45vw" : "(max-width: 760px) 100vw, 50vw"} /></div><figcaption>{project.caption}</figcaption></figure><div className="project-content"><div className="project-organization">{project.organization}</div><h3 id={`${project.id}-heading`}>{project.title}</h3><p className="project-description">{project.description}</p><p className="project-role">{project.role}<span>{project.period}</span></p><div className="project-evidence">{project.evidence.map(item => <div key={item.label}><strong>{item.value}</strong><span>{item.label}</span></div>)}</div><div className="project-contribution"><h4>My contribution</h4><p>{project.contribution}</p></div><div className="project-methods">{project.methods.map(method => <Tag key={method}>{method}</Tag>)}</div><motion.div layout className="project-actions"><Disclosure id={`${project.id}-detail`} title="More about this work"><p>{project.detail}</p></Disclosure>{project.href && <ActionLink href={project.href} external>Read the research report</ActionLink>}</motion.div></div></article>;
}
