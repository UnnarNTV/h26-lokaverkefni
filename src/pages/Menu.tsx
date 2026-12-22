import { useSearchParams } from "react-router";
import { MenuItemCard } from "../components/MenuItemCard";
import { useFetch } from "../hooks/useFetch";
import { useThemeContext } from "../hooks/useThemeContext";
import type { MenuCategory, MenuItem, MenuResponse } from "../types/menu";
import { CategoryFilter } from "../components/CategoryFilter";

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
  const search = searchParams.get("search-filter") ?? "";

  // filter menu items if a category filter is active
  const filteredMenuItems = menuItems
    .filter((menuItem) =>
      menuItem.name.toLocaleLowerCase().includes(search.toLocaleLowerCase()),
    )
    .filter(
      (menuItem) => !categoryFilter || menuItem.category === categoryFilter,
    );

  function handleCategoryFilter(categoryId: string) {
    setSearchParams({ category: categoryId, "search-filter": search });
  }

  function handleClearCategoryFilter() {
    setSearchParams({ category: "", "search-filter": search });
  }

  function setSearchFilter(value: string) {
    setSearchParams({
      category: categoryFilter ? categoryFilter : "",
      "search-filter": value,
    });
  }

  return (
    <div className={`menu-container card--normal ${theme}`}>
      <h2 className="centered">Matseðill</h2>

      {/* Search bar and category filter buttons*/}
      <div className="search-filter">
        <input
          className="search"
          type="search"
          value={search}
          placeholder="Leita eftir nafni"
          aria-label="Innsláttarreitur fyrir leit á nafni"
          onChange={(e) => setSearchFilter(e.target.value)}
        />
        {/* Buttons that filter menu items by category */}
        {menuCategories.map((category) => (
          <CategoryFilter
            key={`filter-${category.id}`}
            menuCategory={category}
            selectedCategory={categoryFilter}
            onCategoryFilter={() => handleCategoryFilter(category.id)}
          />
        ))}
        {menuCategories.length > 0 && (
          <button
            className={`button--filter ${theme}`}
            onClick={handleClearCategoryFilter}
          >
            Hreinsa síu
          </button>
        )}
      </div>
      <div className="menu">
        {/* If search term and/or filters find no menu items, inform the user */}
        {filteredMenuItems.length === 0 && (
          <div className="nothing-found">
            <h2>Engir réttir fundust!</h2>
            <p>Breyttu leitarorði eða síu til að finna rétti.</p>
          </div>
        )}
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
