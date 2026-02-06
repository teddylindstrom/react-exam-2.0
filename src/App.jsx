// Vi importerar nödvändiga komponenter och sidor för att skapa en flersidig applikation med React Router.
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Watchlist from "./pages/Watchlist/Watchlist";
import Contact from "./pages/Contact/Contact";

// App hanterar routing och navigering i applikationen. 
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/watchlist" element={<Watchlist />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<h1>Sidan hittades inte</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

// Här exporterar vi huvudkomponenten App så att den kan användas i andra delar av applikationen.
export default App;
