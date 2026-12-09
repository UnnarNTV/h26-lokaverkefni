import type { MenuItem } from "../types/menu";

type MenuItemCardProps = {
  menuItem: MenuItem;
};

export function MenuItemCard({ menuItem }: MenuItemCardProps) {
  return (
    <div className="card--thin">
      <h3>{menuItem.name}</h3>
      <p>{menuItem.description}</p>
    </div>
  );
}
