import { useFetch } from "../hooks/useFetch";
import type { RandomQuote } from "../types/quote";

export function Home() {
  const { data, loading, error } = useFetch<RandomQuote>(
    "https://dummyjson.com/quotes/random",
  );
  if (loading) return <h1>Loading data</h1>;
  if (error) return <h1>{error}</h1>;
  if (!data) return <h1>No data found!</h1>;

  return (
    <>
      <div className="card hero">
        <h1>Nordic Bites</h1>
        <div className="slogan">
          <p>„Góður matur – góð stund“</p>
        </div>
      </div>
      <div className="card">
        <p className="quote">"{data.quote}"</p>
        <p className="author">- {data.author}</p>
      </div>
    </>
  );
}
