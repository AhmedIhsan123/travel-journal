import globeIcon from "../assets/images/globe-icon.png";

export default function Header() {
	return (
		<header>
			<img src={globeIcon} alt="globe icon" />
			<h1>my travel journal.</h1>
		</header>
	);
}
