import { Link, useParams } from "react-router";
import { useFetch } from "../hooks/useFetch";
import type { MenuResponse } from "../types/menu";
import { useThemeContext } from "../hooks/useThemeContext";
import { CircleExclamationPoint, Leaf } from "lucide-react";

export function MenuItem() {
  const { theme } = useThemeContext();
  const { id } = useParams();
  const { data, loading, error } = useFetch<MenuResponse>(
    "/public/data/menu.json",
  );

  if (loading) return <h1>Loading data...</h1>;
  if (error) return <h1>{error}</h1>;
  if (!data) return <h1>No data found</h1>;

  const menuItem = data.menuItems.find(
    (menuItem) => menuItem.id === Number(id),
  );

  // If no menu item is found with the id specified in url
  if (!menuItem)
    return (
      <div className="container center-content">
        <div className={`card--normal ${theme}`}>
          <h2 className="not-found">{<CircleExclamationPoint size={40} />}</h2>
          <h2 className="not-found">Matur með auðkenni {id} fannst ekki!</h2>
          <Link to="/matsedill">Aftur á matseðil</Link>
        </div>
      </div>
    );
  const category = data.categories.find(
    (category) => category.id === menuItem?.category,
  );
  return (
    <div className="container">
      <section className={`card--normal ${theme}`}>
        <h2>
          {menuItem?.name} - {menuItem?.price.toLocaleString("de-DE")} kr.{" "}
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
        <Link to="/matsedill">Aftur á matseðil</Link>
      </section>
    </div>
  );
}
