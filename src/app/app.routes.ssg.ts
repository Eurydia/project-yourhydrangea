import { RenderMode, ServerRoute } from '@angular/ssr';

export const ssgRoutes: ServerRoute[] = [
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
