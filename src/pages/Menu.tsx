import { useSearchParams } from "react-router";
import { MenuItemCard } from "../components/MenuItemCard";
import { useFetch } from "../hooks/useFetch";
import { useThemeContext } from "../hooks/useThemeContext";
import type { MenuCategory, MenuItem, MenuResponse } from "../types/menu";

export function Menu() {
  const { theme } = useThemeContext();
  const { data, loading, error } = useFetch<MenuResponse>(
    "/public/data/menu.json",
  );
  const [searchParams, setSearchParams] = useSearchParams();
  if (loading) return <h1>Loading data</h1>;
  if (error) return <h1>{error}</h1>;
  if (!data) return <h1>No data found!</h1>;
  const menuCategories: MenuCategory[] = data.categories;
  const menuItems: MenuItem[] = data.menuItems;
  const categoryFilter = searchParams.get("category");

  // filter menu items if a category filter is active
  const filteredMenuItems = menuItems.filter(
    (menuItem) => !categoryFilter || menuItem.category === categoryFilter,
  );

  function handleCategoryFilter(categoryId: string) {
    setSearchParams({ category: categoryId });
  }

  function handleClearCategoryFilter() {
    setSearchParams({ category: "" });
  }

  return (
    <div className={`menu-container card--normal ${theme}`}>
      {/* Category filter buttons */}
      <h2 className="centered">Matseðill</h2>
      {/* Buttons that filter menu items by category */}
      {menuCategories.map((category) => (
        <button
          key={`button-${category.id}`}
          onClick={() => handleCategoryFilter(category.id)}
        >
          {category.name}
        </button>
      ))}
      {menuCategories.length > 0 && (
        <button onClick={handleClearCategoryFilter}>Hreinsa filter</button>
      )}
      <div className="menu">
        {/* For each category, I count the number of menu items belonging to it. If menu items exist for that category 
        I create a div that contins the category name and map every menu item belonging to it into a menu item card within it */}
        {menuCategories.map((category) =>
          filteredMenuItems.filter(
            (menuItem) => menuItem.category === category.id,
          ).length > 0 ? (
            <div className="menu-category" key={category.id}>
              <h3>{category.name}</h3>
              <div className="menu-category-items">
                {filteredMenuItems
                  .filter((menuItem) => menuItem.category === category.id)
                  .map((menuItem) => (
                    <MenuItemCard key={menuItem.id} menuItem={menuItem} />
                  ))}
              </div>
            </div>
          ) : (
            ""
          ),
        )}
      </div>
    </div>
  );
}
