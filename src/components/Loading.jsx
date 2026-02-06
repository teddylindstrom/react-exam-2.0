/* Här importerar vi Loading */
import "./Loading.css";

/* Här förklarar vi hur användaren ser att något laddas. */
function Loading({ text = "Loading..." }) {
  return <p className="loading">{text}</p>;
}

/* Här exporterar vi komponenten Loading */
export default Loading;