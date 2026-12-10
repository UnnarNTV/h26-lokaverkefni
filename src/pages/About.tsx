import { useThemeContext } from "../hooks/useThemeContext";
import nbExterior from "../assets/nb-exterior.png";

export function About() {
  const { theme } = useThemeContext();
  return (
    <div className="container">
      <img
        width="1448"
        height="1086"
        src={nbExterior}
        className={`about-image ${theme}`}
        alt="The front of our restaurant"
      />
      <section className={`card--normal ${theme}`}>
        <h2>Um okkur</h2>
        <p>
          Velkomin á Nordic Bites – fjölskyldurekinn veitingastað sem leggur
          áherslu á ferskt hráefni og norræna matarmenningu. Við trúum því að
          matur sé upplifun, ekki bara nauðsyn, og markmið okkar er að skapa
          hlýlegt umhverfi þar sem gestir geta notið góðra máltíða og notalegrar
          stemninga.
        </p>
      </section>
    </div>
  );
}
