import { Component, OnDestroy, OnInit, signal, WritableSignal, ChangeDetectionStrategy } from "@angular/core";
import { ToolLeftComponent } from "./toolLeft/toolLeft.component";
import { TranslocoPipe } from "@jsverse/transloco";
import { BlogrollComponent } from "./blogroll/blogroll.component";
import { timer, map, shareReplay, tap, Subscription } from 'rxjs';

interface Duration {
  days: number;
  hours: string;
  minutes: string;
  seconds: string;
}

@Component({
  selector: 'blog-footer',
  templateUrl: './footer.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [TranslocoPipe, ToolLeftComponent, BlogrollComponent]
})
export class FooterComponent implements OnInit, OnDestroy {

  private readonly startMs: number = 1797673740835;

  public operaMs: WritableSignal<Duration | undefined> = signal<Duration | undefined>(undefined);

  private sub$?: Subscription;

  private readonly duration$ = timer(0, 1000).pipe(
    map(() => Math.max(0, Date.now() - this.startMs)),
    map(ms => {
      let rest = Math.floor(ms / 1000);
      const days = Math.floor(rest / 86400); rest %= 86400;
      const hours = Math.floor(rest / 3600); rest %= 3600;
      const minutes = Math.floor(rest / 60);
      const seconds = rest % 60;
      const pad = (n: number) => String(n).padStart(2, '0');
      return { days, hours: pad(hours), minutes: pad(minutes), seconds: pad(seconds) };
    }),
    tap((res: Duration) => {
      this.operaMs.set(res);
    }),
    shareReplay({ bufferSize: 1, refCount: true }),   // ← 关键
  );

  constructor() { }

  ngOnInit() {
    this.sub$ = this.duration$.subscribe();
  }

  ngOnDestroy() {
    this.sub$?.unsubscribe();
  }

}