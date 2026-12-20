export type Project = 'marisearch' | 'aslora' | 'rewand'

const projects: Project[] = ['marisearch', 'aslora', 'rewand']
const firstPart = window.location.hostname.split('.')[0]

export const projectSubdomain: Project | null =
  projects.find(p => p === firstPart) ?? null