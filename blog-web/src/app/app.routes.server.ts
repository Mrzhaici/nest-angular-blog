import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: '**',
    // 服务端渲染
    // renderMode: RenderMode.Prerender
    // 客服端渲染
    renderMode: RenderMode.Client
  }
];
