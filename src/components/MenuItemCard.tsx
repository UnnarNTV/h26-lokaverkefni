import { Link } from "react-router";
import { useThemeContext } from "../hooks/useThemeContext";
import type { MenuItem } from "../types/menu";
import { Leaf } from "lucide-react";

type MenuItemCardProps = {
  menuItem: MenuItem;
};

export function MenuItemCard({ menuItem }: MenuItemCardProps) {
  const { theme } = useThemeContext();
  return (
    <div className={`card--thin ${theme}`}>
      <h3>{menuItem.name}</h3>
      {menuItem.vegetarian && (
        <p className={`vegan ${theme}`}>
          <Leaf />
          Vegan
        </p>
      )}
      <p>{menuItem.description}</p>
      <p>{menuItem.price}kr.</p>
      <Link to={`/matsedill/${menuItem.id}`} className={theme}>
        Nánar
      </Link>
    </div>
  );
}
