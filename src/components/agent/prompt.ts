import type { CollectionInfo, CollectionScreen } from '../../data/collections/stratum'

export const stacks = [
  'My project’s existing stack',
  'React + TypeScript',
  'Next.js + TypeScript',
  'Vue',
  'HTML, CSS and JavaScript',
] as const

export function compilePrompt(collection: CollectionInfo, screens: readonly CollectionScreen[], brief: string, stack: string, includeGuide: boolean) {
  const { project } = collection
  const screenLines = screens.map(screen => {
    const capture = screen.previews[0]
    return [
      `### ${screen.title} (${screen.id})`,
      screen.description,
      `- Reference: [${capture.file}](screenshots/${capture.file}) (${capture.width} × ${capture.height} px).`,
      `- Local site path: ${capture.src}`,
      `- Components: ${screen.components}.`,
      `- Interaction: ${screen.interaction}`,
    ].join('\n')
  }).join('\n\n')
  return [
    `# Build with the ${project.name} collection`,
    project.description,
    `## Project brief\n${brief.trim() || 'Use the selected references as a starting point for an original product.'}`,
    `## Technology stack\n${stack}`,
    `## Reference files (${screens.length})\nOpen repository files under public/projects/${project.id}/ or use the paths relative to this prompt in the downloaded ZIP. Inspect the selected captures before implementing. If your agent is outside this project, unpack the ZIP and attach the downloaded references manually.`,
    screenLines || 'No screenshots selected. Work from the brief and implementation guidelines.',
    includeGuide ? `## Design context\nRead [DESIGN.md](DESIGN.md) in the ZIP or open ${collection.guideUrl} on the local site. ${collection.tokens}` : '',
    '## Implementation guidelines\n- Derive information hierarchy and component behavior from the selected references. Use original branding, content, and demo data.\n- Use semantic elements, keyboard controls, responsive layouts, visible focus, and clear form feedback.\n- Keep local simulations labeled. Avoid claims that require production evidence.\n- Verify the relevant views at mobile and desktop widths and test navigation and control states.',
  ].filter(Boolean).join('\n\n') + '\n'
}
