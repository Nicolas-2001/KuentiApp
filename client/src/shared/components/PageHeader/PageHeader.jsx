import "./PageHeader.css";

export default function PageHeader({ eyebrow, title }) {
	return (
		<header className="page-header">
			{eyebrow && <p className="page-header__eyebrow">{eyebrow}</p>}
			<h1 className="page-header__title">{title}</h1>
		</header>
	);
}
