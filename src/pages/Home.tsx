import { MenuItemCard } from "../components/MenuItemCard";
import { useFetch } from "../hooks/useFetch";
import type { MenuResponse } from "../types/menu";
import type { RandomQuote } from "../types/quote";

export function Home() {
  const {
    data: quoteData,
    loading: quoteLoading,
    error: quoteError,
  } = useFetch<RandomQuote>("https://dummyjson.com/quotes/random");

  const {
    data: menuData,
    loading: menuLoading,
    error: menuError,
  } = useFetch<MenuResponse>("/public/data/menu.json");

  if (quoteLoading || menuLoading) return <h1>Loading data</h1>;
  if (quoteError) return <h1>{quoteError}</h1>;
  if (menuError) return <h1>{menuError}</h1>;
  if (!quoteData) return <h1>No data found!</h1>;
  if (!menuData) return <h1>No data found!</h1>;
  return (
    <>
      <div className="hero">
        <h1>Nordic Bites</h1>
        <div className="slogan">
          <p>„Góður matur – góð stund“</p>
        </div>
      </div>
      <div className="card--normal">
        <p className="quote">"{quoteData.quote}"</p>
        <p className="author">- {quoteData.author}</p>
      </div>
      {menuData.menuItems.slice(0, 3).map((menuItem) => (
        <MenuItemCard key={menuItem.id} menuItem={menuItem} />
      ))}
    </>
  );
}
