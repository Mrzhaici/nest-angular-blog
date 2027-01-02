
export interface NavListType {
  label: string,
  route: string,
  exact?: boolean,
  "children"?: NavListType[]
}


export const navListObj: NavListType[] = [
  {
    label: 'blog.home',
    route: 'home',
    exact: true
  },
  {
    label: 'blog.article',
    route: 'article'
  },
  {
    label: 'blog.photography',
    route: 'photography'
  },
  {
    label: 'blog.message',
    route: 'message'
  },
]