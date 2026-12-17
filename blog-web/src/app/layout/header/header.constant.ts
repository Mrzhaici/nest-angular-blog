
export interface NavListType {
  label: string,
  navRoute: string,
  active: boolean,
  "children"?: NavListType[]
}


export const navListObj: NavListType[] = [
  {
    label: "blog.home",
    navRoute: 'home',
    active: false
  },
  {
    label: "blog.article",
    navRoute: 'article',
    active: false
  },
  {
    label: "blog.photography",
    navRoute: 'photography',
    active: false
  },
  {
    label: "blog.message",
    navRoute: 'message',
    active: false
  },
  /* {
    label: "blog.management",
    navRoute: 'management',
    active: false
  }, */
]