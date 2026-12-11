import { Link } from "react-router";
import { useThemeContext } from "../hooks/useThemeContext";
import type { MenuItem } from "../types/menu";

type MenuItemCardProps = {
  menuItem: MenuItem;
};

export function MenuItemCard({ menuItem }: MenuItemCardProps) {
  const { theme } = useThemeContext();
  return (
    <div className={`card--thin ${theme}`}>
      <h3>{menuItem.name}</h3>
      <p>{menuItem.description}</p>
      <p>{menuItem.price}kr.</p>
      <Link to={`/matsedill/${menuItem.id}`} className={theme}>
        Nánar
      </Link>
    </div>
  );
}
