const numberFormatter = new Intl.NumberFormat("es-CO");

export function formatCOP(amount) {
	return `$${numberFormatter.format(amount)}`;
}
