export interface MenuCategory {
  id: string;
  name: string;
}

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  vegetarian: boolean;
  allergens: string[];
}

export interface MenuResponse {
  categories: MenuCategory[];
  menuItems: MenuItem[];
}
