
export interface NavItem {
  label: string;
  route: string;
  icon?: string;
  exact?: boolean;
}
export interface NavGroup {
  title?: string;
  items: NavItem[];
}


export const navListGroup: NavGroup[] = [
  {
    title: "blog.summary",
    items: [
      {
        label: "blog.management.summary",
        route: "dashboard",
        icon: "dashboard",
        exact: true
      }
    ]
  },
  {
    title: "blog.content",
    items: [
      {
        label: "blog.management.article",
        route: "article",
        icon: "article",
        exact: false
      },
      {
        label: "blog.management.writing",
        route: "writing",
        icon: "writing",
        exact: false
      },
      {
        label: "blog.management.tag",
        route: "tag",
        icon: "tag",
        exact: false
      },
      {
        label: "blog.management.photography",
        route: "photography",
        icon: "photography",
        exact: false
      },
    ]
  },
  {
    title: "blog.other",
    items: [
      {
        label: "blog.management.message",
        route: "message",
        icon: "message",
        exact: true
      }
    ]
  },
]