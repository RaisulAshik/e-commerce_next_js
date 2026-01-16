// Category types
export interface Category {
  id: string;
  name: string;
  slug: string;
  icon?: string;
  image?: string;
  description?: string;
  productCount: number;
  color?: string;
  parentId?: string;
  children?: Category[];
}

export interface CategoryWithSubcategories extends Category {
  subcategories: Subcategory[];
}

export interface Subcategory {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
}