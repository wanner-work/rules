import { createRouter } from '@tanstack/react-router'
import { routeTree } from '@/routeTree.gen'

export default function createApplicationRouter() {
  return createRouter({
    routeTree,
    scrollRestoration: true
  })
}
