import { StratumMark, stratumPath } from '../../projects/stratum/components/Brand'
import type { PublishedProject } from '../projects'
import { captureSizes, marketingSections } from './stratum-captures'

export const stratumAssetRoot = '/projects/stratum'
export const stratumGuide = stratumAssetRoot + '/design/DESIGN.md'

export const screenshotUrl = (file: string) => stratumAssetRoot + '/screenshots/' + file

export const stratumProject = {
  id: 'stratum',
  number: 1,
  name: 'Stratum',
  category: 'SaaS',
  discipline: 'Developer Tools / Cloud Infrastructure',
  description: 'A modern cloud platform concept for deploying, managing, and scaling digital experiences.',
  icon: StratumMark,
  status: 'Published',
  topics: ['Styles', 'Motion', 'Components'],
  preview: {
    src: screenshotUrl('home.webp'),
    alt: 'Stratum homepage with a blue diagram of layered cloud infrastructure',
    layers: [screenshotUrl('projects.webp'), screenshotUrl('pricing.webp')],
  },
} satisfies PublishedProject

export type ScreenGroup = 'marketing' | 'product' | 'flow'
export type Capture = { name: string; file: string; width: number; height: number; src: string }
export type CollectionScreen = { id: string; title: string; description: string; group: ScreenGroup; route: string; previews: Capture[]; components: string; interaction: string }

function capture(file: string, name: string): Capture {
  const [width, height] = captureSizes[file]
  return { file, name, width, height, src: screenshotUrl(file) }
}

function screen(id: string, title: string, group: ScreenGroup, path: string, description: string, components: string, interaction: string): CollectionScreen {
  const previews = [capture(id + '.webp', 'Desktop viewport')]
  const sections = marketingSections[id]
  if (sections) {
    previews.push(capture(id + '-full.webp', 'Full page'))
    previews.push(...sections.map(section => capture(section.file, section.name)))
  }
  return { id: 'stratum-' + id, title, group, route: stratumPath + path, description, components, interaction, previews }
}

export const stratumScreens = [
  screen('home', 'Homepage', 'marketing', '', 'A layered control-plane diagram anchors the product story and leads into the AI and deployment sections.', 'Marketing navigation, blueprint illustration, services and release cards', 'Accessible disclosure navigation, section links, signup and demo console entry.'),
  screen('pricing', 'Pricing', 'marketing', '/pricing', 'Three illustrative plans lead to a filterable comparison and expandable FAQ.', 'Billing switch, plan cards, responsive feature tables, FAQ disclosures', 'Switch billing periods, filter by group, show differences, expand answers.'),
  screen('enterprise', 'Enterprise', 'marketing', '/enterprise', 'Governance and security concepts lead through an illustrative network topology to a local sales form.', 'Blueprint, governance diagram, labeled form fields and a confirmation', 'Validate and submit demo details locally, then clear the form.'),
  screen('projects', 'Projects overview', 'product', '/dashboard', 'The console opens with scoped workspace navigation, usage panels, and a project creation empty state.', 'Workspace switcher, project scope, usage panels and modal forms', 'Choose a template or built-in repository. Create and persist a local project.'),
  screen('deployments', 'Deployments', 'product', '/dashboard/deployments', 'Filters sit above an empty state and become a releases table after a demo project is created.', 'Search field, environment and status selectors, release table', 'Filter simulated deployments and clear filters when there are no matches.'),
  screen('analytics', 'Analytics', 'product', '/dashboard/analytics', 'A project picker precedes a clearly labeled traffic report.', 'Project selector, date range control, accessible line chart and summary', 'Choose a demo project and change the reporting range.'),
  screen('storage', 'Storage', 'product', '/dashboard/storage', 'A compact catalog describes object, key-value, and relational data surfaces.', 'Provider rows, resource dialog, resource list and status badges', 'Create persistent local resources by provider type and workspace.'),
  screen('signup', 'Choose a signup method', 'flow', '/signup', 'The authentication card offers an explicit demo account, simulated provider entry and an email route.', 'Demo button, provider buttons, additional options disclosure and email link', 'Show loading before opening the console. Keep provider actions local.'),
  screen('email', 'Enter demo email', 'flow', '/signup/email', 'The email branch asks for an example.com address and explains how to trigger validation.', 'Labeled email field, primary action and back link', 'Validate a reserved example.com address without sending email.'),
  screen('email-error', 'Email error state', 'flow', '/signup/email?state=error', 'An inline error keeps the attempted address available for correction.', 'Inline alert, invalid field styling and recovery guidance', 'Allow correction, another signup option, or retry with the working demo address.'),
] as const

export const stratumCollection = {
  project: stratumProject,
  screens: stratumScreens,
  guideUrl: stratumGuide,
  tokens: 'Geist and Geist Mono, #fafafa canvas, #ffffff surfaces, #171717 ink, #ebebeb hairlines, and #0072f5 interactive accent.',
}

export type CollectionInfo = {
  project: PublishedProject
  screens: readonly CollectionScreen[]
  guideUrl: string
  tokens: string
}
