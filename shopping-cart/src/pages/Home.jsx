import home from "../assets/home.jpg"
import "./Home.css"

const Home = () => {
	return (
		<div className="home">
			<div>
				<h4>PREMIUM ITEMS</h4>
				<h1>Best general store</h1>
				<p>
					Shop the best items on the internet.Clean design, great prices, fast
					delivery.
				</p>
				<button className="home-button">Shop now</button>
			</div>
			<div className="home-img">
				<img src={home} alt="store image" />
			</div>
		</div>
	);
};
export default Home;
