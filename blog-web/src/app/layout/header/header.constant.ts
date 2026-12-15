
export interface NavListType {
  navName: string,
  navRoute: string
  "children"?: NavListType[]
}


export const navListObj: NavListType[] = [
  {
    navName: "blog.home",
    navRoute: 'home'
  },
  {
    navName: "blog.article",
    navRoute: 'article'
  },
  {
    navName: "blog.technology",
    navRoute: 'technology'
  },
  {
    navName: "blog.photography",
    navRoute: 'photography'
  },
  {
    navName: "blog.management",
    navRoute: 'management'
  },
]