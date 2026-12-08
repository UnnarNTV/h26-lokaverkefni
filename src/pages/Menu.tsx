import { MenuItemCard } from "../components/MenuItemCard";
import { useFetch } from "../hooks/useFetch";
import type { MenuResponse } from "../types/menu";

export function Menu() {
  const { data, loading, error } = useFetch<MenuResponse>(
    "/public/data/menu.json",
  );
  if (loading) return <h1>Loading data</h1>;
  if (error) return <h1>{error}</h1>;
  if (!data) return <h1>No data found!</h1>;
  return (
    <>
      <h1>Our Menu</h1>
      {data.menuItems.map((menuItem) => (
        <MenuItemCard key={menuItem.id} menuItem={menuItem} />
      ))}
    </>
  );
}
