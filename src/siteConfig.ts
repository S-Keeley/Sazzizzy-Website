export type Project = 'marisearch' | 'aslora' | 'pipandlu'

const projects: Project[] = ['marisearch', 'aslora', 'pipandlu']
const firstPart = window.location.hostname.split('.')[0]

export const projectSubdomain: Project | null =
  projects.find(p => p === firstPart) ?? null