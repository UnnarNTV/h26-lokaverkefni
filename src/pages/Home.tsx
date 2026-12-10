import { MenuItemCard } from "../components/MenuItemCard";
import { useFetch } from "../hooks/useFetch";
import { useThemeContext } from "../hooks/useThemeContext";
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

  const { theme } = useThemeContext();

  return (
    <>
      <div className="hero">
        <h1>Nordic Bites</h1>
        <p className="slogan">Góður matur – góð stund</p>
      </div>
      <div className="container">
        <section className={`card--normal ${theme}`}>
          <h2>Orð til umhugsunar</h2>
          {quoteLoading ? (
            <p>Hleð inn tilvitnun...</p>
          ) : quoteError ? (
            <p>{quoteError}</p>
          ) : !quoteData ? (
            <p>No quote found!</p>
          ) : (
            <>
              <p className="quote">"{quoteData.quote}"</p>
              <p className="author">- {quoteData.author}</p>
            </>
          )}
        </section>
        <section className={`card--normal ${theme}`}>
          <h2>Velkomin á Nordic Bites!</h2>
          <p>
            Á Nordic Bites mætast norræn matarhefð og nútímaleg matargerð í
            hlýlegu og afslöppuðu umhverfi. Við leggjum áherslu á ferskt
            hráefni, fjölbreytt bragð og rétti sem gleðja bæði auga og
            bragðlauka. Hvort sem þú vilt njóta notalegrar kvöldstundar með
            ástvinum, hitta vini yfir góðri máltíð eða einfaldlega gera þér
            dagamun, tökum við vel á móti þér. Komdu og njóttu þess besta sem
            norræn matargerð hefur upp á að bjóða.{" "}
            <em>Góður matur – góð stund.</em>
          </p>
        </section>
        <section className={`card--normal ${theme}`}>
          <h2>Vinsælir réttir</h2>
          {menuLoading ? (
            <p>Hleð inn réttum...</p>
          ) : menuError ? (
            <p>{menuError}</p>
          ) : !menuData ? (
            <p>Enginn réttur fannst!</p>
          ) : (
            menuData.menuItems
              .slice(0, 3)
              .map((menuItem) => (
                <MenuItemCard key={menuItem.id} menuItem={menuItem} />
              ))
          )}
        </section>
      </div>
    </>
  );
}
