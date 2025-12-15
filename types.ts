export interface NavItem {
  label: string;
  href: string;
}

export interface Article {
  id: string;
  category: string;
  date: string;
  title: string;
  imageUrl: string;
  featured?: boolean;
}