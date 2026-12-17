import { Link, useParams } from "react-router";
import { useFetch } from "../hooks/useFetch";
import type { MenuResponse } from "../types/menu";
import { useThemeContext } from "../hooks/useThemeContext";
import { Leaf } from "lucide-react";

export function MenuItem() {
  const { theme } = useThemeContext();
  const { id } = useParams();
  const { data, loading, error } = useFetch<MenuResponse>(
    "/public/data/menu.json",
  );
  const menuItem = data?.menuItems.find(
    (menuItem) => menuItem.id === Number(id),
  );
  const category = data?.categories.find(
    (category) => category.id === menuItem?.category,
  );
  return (
    <div className="container">
      <section className={`card--normal ${theme}`}>
        <h2>
          {menuItem?.name} - {menuItem?.price}kr.{" "}
        </h2>

        {menuItem && menuItem?.allergens.length > 0 ? (
          <p>
            Ofnæmisvaldar:
            {menuItem?.allergens.map((allergen) => (
              <span key={allergen} className={`allergen ${theme}`}>
                {" "}
                {allergen}{" "}
              </span>
            ))}
          </p>
        ) : (
          <p>Engir ofnæmisvaldar</p>
        )}
        {menuItem?.vegetarian && (
          <p className={`vegan ${theme}`}>
            <Leaf />
            Vegan
          </p>
        )}
        <p>Flokkur: {category?.name}</p>
        <p>{menuItem?.description}</p>
        <Link to="/matsedill" className={theme}>
          Aftur á matseðil
        </Link>
      </section>
    </div>
  );
}
