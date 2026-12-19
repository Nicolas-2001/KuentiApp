const numberFormatter = new Intl.NumberFormat("es-CO");

export function formatCOP(amount, { sign = false } = {}) {
	const formatted = `$${numberFormatter.format(Math.abs(amount))}`;

	if (amount < 0) {
		return `−${formatted}`;
	}
	if (sign && amount > 0) {
		return `+${formatted}`;
	}
	return formatted;
}
