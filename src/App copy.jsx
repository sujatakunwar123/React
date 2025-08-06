import "./App.css";
import Card from "./components/Card";
import Conditional from "./components/Conditional";
import Navbar from "./components/Navbar";
import Props from "./components/Props";
import Movies from "./data/Movies";

function App() {
	return (
		<>
			{/* <h1 className="my-class">Hello World</h1> */}
			<Navbar />
			<div className="app-container">
				{/* <Card
					title="Avengers: Endgame"
					director="Anthony & Joe Russo"
					release="2019-04-26"
					image="https://m.media-amazon.com/images/I/81ExhpBEbHL._AC_SY679_.jpg"
				/>

				<Card
					title="Interstellar"
					director="Christopher Nolan"
					release="2014-11-07"
					image="https://m.media-amazon.com/images/I/91kFYg4fX3L._AC_SY679_.jpg"
				/>
				<Card
					title="The Godfather"
					director="Francis Ford Coppola"
					release="1972-03-24"
					image="https://m.media-amazon.com/images/I/51rOnIjLqzL._AC_.jpg"
				/>

				<Card
					title="Forrest Gump"
					director="Robert Zemeckis"
					release="1994-07-06"
					image="https://m.media-amazon.com/images/I/61+Q6Rh3OQL._AC_SY679_.jpg"
				/>
				<Card
					title="Fight Club"
					director="David Fincher"
					release="1999-10-15"
					image="https://m.media-amazon.com/images/I/51v5ZpFyaFL._AC_.jpg"
				/>
				<Card
					title="The Matrix"
					director="Lana & Lilly Wachowski"
					release="1999-03-31"
					image="https://m.media-amazon.com/images/I/51EG732BV3L._AC_.jpg"
				/>
				<Card
					title="Avengers: Endgame"
					director="Anthony & Joe Russo"
					release="2019-04-26"
					image="https://m.media-amazon.com/images/I/81ExhpBEbHL._AC_SY679_.jpg"
				/>

				<Card
					title="Interstellar"
					director="Christopher Nolan"
					release="2014-11-07"
					image="https://m.media-amazon.com/images/I/91kFYg4fX3L._AC_SY679_.jpg"
				/>
				<Card
					title="The Godfather"
					director="Francis Ford Coppola"
					release="1972-03-24"
					image="https://m.media-amazon.com/images/I/51rOnIjLqzL._AC_.jpg"
				/>

				<Card
					title="Forrest Gump"
					director="Robert Zemeckis"
					release="1994-07-06"
					image="https://m.media-amazon.com/images/I/61+Q6Rh3OQL._AC_SY679_.jpg"
				/>
				<Card
					title="Fight Club"
					director="David Fincher"
					release="1999-10-15"
					image="https://m.media-amazon.com/images/I/51v5ZpFyaFL._AC_.jpg"
				/>
				<Card
					title="The Matrix"
					director="Lana & Lilly Wachowski"
					release="1999-03-31"
					image="https://m.media-amazon.com/images/I/51EG732BV3L._AC_.jpg"
				/>	 */}
				{Movies.map((item, i) => {
					return <Card />;
				})}
			</div>
			{/* <Conditional /> */}
			{/* <Props title="Lumbini City College" /> */}
		</>
	);
}

export default App;
