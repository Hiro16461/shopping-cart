import { Link } from 'react-router';
import './Header.css';

function Header() {
	return (
		<header>
			<div className='home-shop'>
				<Link to='/'>Home</Link>
				<Link to='/shop'>Shop</Link>
			</div>
			<div className='general-store'>
				<Link to='/'>General Store</Link>
			</div>
			<div>
				<Link to='/cart'>Cart</Link>
			</div>
		</header>
	);
}
export default Header;
