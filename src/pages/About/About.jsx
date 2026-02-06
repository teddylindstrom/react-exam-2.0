/* Här importerar vi stil för About sidan */
import "./About.css";

/* Här förklarar vi vad projektet handlar om, vilka teknologier som används och vad syftet är. */
function About() {
  return (
    <div className="container about-page">
      <div className="about-card">
      <h1>About the project🍿</h1>

      <div className="about-block">
      <p>
        This is a project that's built with <strong>React</strong> and 
        <strong> The Movie Database API (TMDB)</strong>.
      </p>
      </div>

      <div className="about-block">
      <p>
        The purpose with the project is to demonstrate how to fetch data from an
        external API, <br/>
        manage state and build a modern interface inspired by Netflix.
      </p>
      </div>

      <h2>Different methods and technologies used</h2>
      <ul>
        <li>React (Hooks)</li>
        <li>JavaScript (ES6)</li>
        <li>TMDB API</li>
        <li>CSS (Grid & Flexbox)</li>
      </ul>

      <div className="about-block">
      <p>
        This project is under continuous development and will be expanded with more
        features <br/> 
        such as favorites, trailers and movie pages.
      </p>
      </div>
    </div>
    </div>
  );
}

/* Här exporterar vi komponenten About */
export default About;