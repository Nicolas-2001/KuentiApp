import AppHeader from "../AppHeader/AppHeader";
import BottomNav from "../BottomNav/BottomNav";
import "./AppLayout.css";

export default function AppLayout({ user, children }) {
	return (
		<div className="app-layout">
			<AppHeader user={user} />
			<main className="app-layout__main">{children}</main>
			<BottomNav active="/" />
		</div>
	);
}
