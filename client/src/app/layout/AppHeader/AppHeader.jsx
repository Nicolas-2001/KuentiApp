import Logo from "../../../shared/components/Logo/Logo";
import Avatar from "../../../shared/components/Avatar/Avatar";
import "./AppHeader.css";

export default function AppHeader({ user }) {
	return (
		<header className="app-header">
			<Logo />
			<Avatar name={user.name} />
		</header>
	);
}
