
export interface NavItem {
  id: string;
  label: string;
  path: string;
  row: number;
}

export interface Artwork {
  id: string;
  title: string;
  year: string;
  imageUrl: string;
}

export interface SubNavItem {
  label: string;
  path: string;
}

export interface SubNavEntry {
  items: SubNavItem[];
  note?: string[];
}
