import "./Avatar.css";

export default function Avatar({ name }) {
	const initials = name
		.split(" ")
		.filter(Boolean)
		.slice(0, 2)
		.map((word) => word[0].toUpperCase())
		.join("");

	return (
		<span className="avatar" role="img" aria-label={name}>
			<span aria-hidden="true">{initials}</span>
		</span>
	);
}
