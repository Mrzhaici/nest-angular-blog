import { Component, inject } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map, of, switchMap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Title } from "@angular/platform-browser";
import { TranslocoService } from '@jsverse/transloco';

@Component({
  selector: 'blog-root',
  imports: [RouterOutlet],
  template: `
  <div class="min-h-screen bg-cyan-50/20">
      <router-outlet />
  </div>
  <!-- bg-[oklch(98.7%_0.026_102.212)] -->
`,
})
export class App {

  private router: Router = inject(Router);

  private translocoService: TranslocoService = inject(TranslocoService);

  private title: Title = inject(Title);

  constructor() {

    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      // 每次路由结束，取出当前最深路由的 title key
      map(() => {
        let snapshot = this.router.routerState.snapshot.root;
        while (snapshot.firstChild) {
          snapshot = snapshot.firstChild;
        }
        return snapshot.data['title'] as string | undefined;
      }),
      // 切换 key 时，自动切换对应的翻译流
      switchMap((key) => key ? this.translocoService.selectTranslate(key) : of('')),
      takeUntilDestroyed()
    ).subscribe({
      next: (result) => {
        this.title.setTitle(result);
      }
    });
  }


}
