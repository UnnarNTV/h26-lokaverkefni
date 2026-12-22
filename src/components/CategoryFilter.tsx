import { useThemeContext } from "../hooks/useThemeContext";
import type { MenuCategory } from "../types/menu";

type CategoryFilterProps = {
  menuCategory: MenuCategory;
  selectedCategory: string | null;
  onCategoryFilter: () => void;
};
export function CategoryFilter({
  menuCategory,
  selectedCategory,
  onCategoryFilter,
}: CategoryFilterProps) {
  const { theme } = useThemeContext();

  return (
    <button
      className={`button--filter ${selectedCategory === menuCategory.id && "selected-filter"} ${theme}`}
      key={`button-${menuCategory.id}`}
      onClick={onCategoryFilter}
    >
      {menuCategory.name}
    </button>
  );
}
