
export interface NavListType {
  label: string,
  navRoute: string,
  exact?: boolean,
  "children"?: NavListType[]
}


export const navListObj: NavListType[] = [
  {
    label: 'blog.home',
    navRoute: 'home',
    exact: true
  },
  {
    label: 'blog.article',
    navRoute: 'article'
  },
  {
    label: 'blog.photography',
    navRoute: 'photography'
  },
  {
    label: 'blog.message',
    navRoute: 'message'
  },
]