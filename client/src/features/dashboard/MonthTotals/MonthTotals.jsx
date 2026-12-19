import './MonthTotals.css'
import { formatCOP } from '../../../shared/utils/format';

export default function MonthTotals({income, expense}) {

    const balance = income.amount - expense.amount;

    const totals = [
		{
			label: "Ingresos",
			amount: formatCOP(income.amount, { sign: true }),
			caption: `${income.count} movimientos`,
			kind: "income",
		},
		{
			label: "Gastos",
			amount: formatCOP(-expense.amount),
			caption: `${expense.count} movimientos`,
			kind: "expense",
		},
		{
			label: "Balance",
			amount: formatCOP(balance),
			caption: "Ingresos menos gastos",
			kind: "neutral",
		},
	];

    return (
        <dl className="month-totals">
			{totals.map(({ label, amount, caption, kind }) => (
				<div key={label} className="month-totals__item">
					<dt className="month-totals__label">{label}</dt>
					<dd className={`month-totals__amount month-totals__amount--${kind}`}>{amount}</dd>
					<dd className="month-totals__caption">{caption}</dd>
				</div>
			))}
		</dl>
    );
}
