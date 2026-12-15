import IconDashboard from "../../../shared/components/icons/IconDashboard";
import IconHistory from "../../../shared/components/icons/IconHistory";
import IconTarget from "../../../shared/components/icons/IconTarget";
import "./BottomNav.css";

const items = [
	{ label: "Resumen", href: "/", Icon: IconDashboard },
	{ label: "Historial", href: "/history", Icon: IconHistory },
	{ label: "Presupuesto", href: "/budget", Icon: IconTarget },
];

export default function BottomNav({ active }) {
	return (
		<nav className="bottom-nav" aria-label="Navegación principal">
			<ul className="bottom-nav__list">
				{items.map(({ label, href, Icon }) => (
					<li key={href} className="bottom-nav__item">
						<a
							href={href}
							className="bottom-nav__link"
							aria-current={href === active ? "page" : undefined}
						>
							<Icon className="bottom-nav__icon" />
							<span className="bottom-nav__label">{label}</span>
						</a>
					</li>
				))}
			</ul>
		</nav>
	);
}
