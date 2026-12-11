import { CircleExclamationPoint, FileX } from "lucide-react";
import { useThemeContext } from "../hooks/useThemeContext";
import { Link } from "react-router";

export function NotFound() {
  const { theme } = useThemeContext();
  return (
    <div className="container center-content">
      <div className={`card--normal ${theme}`}>
        <h2 className="not-found">{<FileX size={40} />}</h2>
        <h2 className="not-found">404 - Síða finnst ekki!</h2>
        <Link to="/" className={theme}>
          Aftur á forsíðu
        </Link>
      </div>
    </div>
  );
}
