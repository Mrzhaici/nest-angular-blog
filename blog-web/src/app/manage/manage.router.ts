import { Routes } from "@angular/router";
import { ManageComponent } from "./manage.conponent";
import { DashboardComponent } from "./dashboard/dashboard.component";


export const manageRoutes: Routes = [
  {
    path: '',
    component: ManageComponent,
    children: [
      {
        path: "",
        redirectTo: "dashboard",
        pathMatch: "full"
      },
      {
        path: 'dashboard',
        component: DashboardComponent,
        data: {
          title: "blog.management.summary.title"
        }
      },
      {
        path: "article",
        loadComponent: () => import("./article/article.component").then(m => m.ArticleComponent),
        data: {
          title: "blog.management.article.title"
        }
      },
      {
        path: "editor",
        loadComponent: () => import("./editor/editor.component").then(m => m.EditorArticleComponent),
        data: {
          title: "blog.management.writing.title"
        }
      },
      {
        path: "tag",
        loadComponent: () => import("./tag/tag.component").then(m => m.TagComponent),
        data: {
          title: "blog.management.tag.title"
        }
      },
      {
        path: "photography",
        loadComponent: () => import("./photography/photography.component").then(m => m.PhotographyComponent),
        data: {
          title: "blog.management.photography.title"
        }
      }
    ]
  }
]