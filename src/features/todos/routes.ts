export const todoRoutes = [
  {
    path: '/todos',
    name: 'Todos',
    meta: { requiresAuth: true },
    component: () => import('./pages/TodosPage.vue'),
  },
]
