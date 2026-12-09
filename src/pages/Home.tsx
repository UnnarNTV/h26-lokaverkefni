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
        <p className="slogan">Góður matur – góð stund</p>
      </div>
      <section className="card--normal">
        <h2>Góð tilvitnun</h2>
        <p className="quote">"{quoteData.quote}"</p>
        <p className="author">- {quoteData.author}</p>
      </section>
      <section className="card--normal">
        <h2>Velkomin á Nordic Bites!</h2>
        <p>
          Á Nordic Bites mætast norræn matarhefð og nútímaleg matargerð í
          hlýlegu og afslöppuðu umhverfi. Við leggjum áherslu á ferskt hráefni,
          fjölbreytt bragð og rétti sem gleðja bæði auga og bragðlauka. Hvort
          sem þú vilt njóta notalegrar kvöldstundar með ástvinum, hitta vini
          yfir góðri máltíð eða einfaldlega gera þér dagamun, tökum við vel á
          móti þér. Komdu og njóttu þess besta sem norræn matargerð hefur upp á
          að bjóða. <em>Góður matur – góð stund.</em>
        </p>
      </section>
      <section className="card--normal">
        <h2>Vinsælir réttir</h2>
        {menuData.menuItems.slice(0, 3).map((menuItem) => (
          <MenuItemCard key={menuItem.id} menuItem={menuItem} />
        ))}
      </section>
    </>
  );
}
