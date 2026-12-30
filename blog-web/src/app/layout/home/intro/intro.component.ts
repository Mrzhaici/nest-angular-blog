import { Component, inject, ChangeDetectionStrategy } from "@angular/core";
import { Router } from "@angular/router";
import { TranslocoPipe } from "@jsverse/transloco";

interface introNav {
  name: string,
  route: string
}

@Component({
  selector: 'blog-home-intro',
  templateUrl: './intro.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [TranslocoPipe]
})
export class HomeIntroComponent {

  constructor(
    private router: Router
  ){}

  public readonly introNavRouteList: introNav[] = [
    {
      name: "blog.latest.article" ,
      route: "article"
    },
    {
      name: "blog.latest.photography" ,
      route: "photography"
    }
  ];

  public toRouteIntro(routeName?: string) {
    this.introNavRouteList.find((item: introNav) => {
      if(routeName === item?.route) {
        this.router.navigate([routeName]).finally(()=> {console.log("OK")});
      }
    })
  }

}