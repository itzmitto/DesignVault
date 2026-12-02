import type { PublishedProject } from '../projects'

export type ScreenGroup = 'marketing' | 'product' | 'flow'
export type Capture = { name: string; file: string; width: number; height: number; src: string }
export type CollectionScreen = {
  id: string
  title: string
  description: string
  group: ScreenGroup
  route: string
  previews: readonly Capture[]
  components: string
  interaction: string
}

export type CollectionInfo = {
  project: PublishedProject
  screens: readonly CollectionScreen[]
  guideUrl: string
  tokens: string
}
