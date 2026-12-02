import type { ComponentType } from "react";
import { stratumProject } from "./collections/stratum";

export const categories = [
  "All Projects",
  "SaaS",
  "Dashboards",
  "E-commerce",
  "Portfolios",
  "Fitness",
  "Experimental",
] as const;

export type Category = (typeof categories)[number];

export const topics = {
  "#styles": "Styles",
  "#motion": "Motion",
  "#components": "Components",
} as const;
export type Topic = (typeof topics)[keyof typeof topics];

type Project = {
  id: string;
  number: number;
  name: string;
  category: Exclude<Category, "All Projects">;
  discipline: string;
  description: string;
  icon: ComponentType<{ size?: number }>;
  topics?: readonly Topic[];
} & (
  | { status: "Upcoming" }
  | { status: "Published"; preview: { src: string; alt: string; layers?: readonly string[] } }
);

export type PublishedProject = Extract<Project, { status: "Published" }>;

export const plannedProjects = 20;

export const projects: readonly Project[] = [stratumProject];

export const publishedProjects = projects.filter(
  (project) => project.status === "Published",
);
