// 単体の型
export type CategoryType = {
  id: number,
  name: string,
}

// APIレスポンス（GET /api/admin/categories/[id]）の型
export type CategoryResponse = {
  category: CategoryType;
};

// APIレスポンス（GET /api/admin/categories）の一覧用型
export type CategoriesResponse = {
  categories: CategoryType[];
};