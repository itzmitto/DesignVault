import { AudioLines, Box, ChartNoAxesCombined, Command, Dumbbell, Gamepad2 } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export const categories = [
  'All Projects', 'SaaS', 'Dashboard', 'E-commerce', 'Portfolio', 'Fitness', 'Lifestyle', 'Gaming', 'Experimental',
] as const

export type Category = (typeof categories)[number]

export type Project = {
  id: string
  number: number
  name: string
  category: Exclude<Category, 'All Projects'>
  discipline: string
  description: string
  status: 'Upcoming'
  icon: LucideIcon
}

export const plannedProjects = 20

export const projects: readonly Project[] = [
  { id: 'keystream', number: 1, name: 'Keystream', category: 'SaaS', discipline: 'Productivity Software', description: 'A keyboard-first workspace for getting ideas out of your head and into motion.', status: 'Upcoming', icon: Command },
  { id: 'repflow', number: 2, name: 'Repflow', category: 'Fitness', discipline: 'Fitness & Workout', description: 'A training log for building better routines and seeing your strength add up.', status: 'Upcoming', icon: Dumbbell },
  { id: 'arcline', number: 3, name: 'Arcline', category: 'Portfolio', discipline: 'Architecture', description: 'An architecture studio portfolio with room for material, form, and light.', status: 'Upcoming', icon: Box },
  { id: 'monetra', number: 4, name: 'Monetra', category: 'Dashboard', discipline: 'Finance', description: 'A quieter finance dashboard for making sense of where your money goes.', status: 'Upcoming', icon: ChartNoAxesCombined },
  { id: 'frequency', number: 5, name: 'Frequency', category: 'E-commerce', discipline: 'E-commerce', description: 'A listening-room-inspired storefront for audio equipment and everyday listening.', status: 'Upcoming', icon: AudioLines },
  { id: 'aether', number: 6, name: 'Aether', category: 'Gaming', discipline: 'Gaming', description: 'A world-building showcase for a science-fiction game set beyond familiar space.', status: 'Upcoming', icon: Gamepad2 },
]
