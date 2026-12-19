import IconCircleCheck from "../../../shared/components/icons/IconCircleCheck";
import IconInfo from "../../../shared/components/icons/IconInfo";
import IconTriangleAlert from "../../../shared/components/icons/IconTriangleAlert";
import { formatCOP } from "../../../shared/utils/format";
import "./BudgetCard.css";

function getBudgetStatus(limit, spent) {
	if (!limit) {
		return "none";
	}
	return spent > limit ? "over" : "ok";
}

export default function BudgetCard({ limit, spent }) {
	const status = getBudgetStatus(limit, spent);

	if (status === "none") {
		return (
			<section className="budget-card budget-card--none">
				<div className="budget-card__top">
					<span className="budget-card__badge">
						<IconInfo className="budget-card__badge-icon" />
						Sin presupuesto
					</span>
				</div>
				<p className="budget-card__headline">Aún no tienes un límite</p>
				<p className="budget-card__note">
					Llevas <span className="budget-card__value">{formatCOP(spent)}</span> en gastos este
					mes.
				</p>
			</section>
		);
	}

	const isOver = status === "over";
	const percentageSpent = (spent / limit) * 100;
	const percentageLabel = Math.round(percentageSpent);
	const difference = Math.abs(limit - spent);
	const fillWidth = isOver ? (limit / spent) * 100 : percentageSpent;
	const BadgeIcon = isOver ? IconTriangleAlert : IconCircleCheck;

	return (
		<section className={`budget-card budget-card--${status}`}>
			<div className="budget-card__top">
				<span className="budget-card__badge">
					<BadgeIcon className="budget-card__badge-icon" />
					{isOver ? "Límite excedido" : "Dentro del límite"}
				</span>
				<span className="budget-card__percent">{percentageLabel}% usado</span>
			</div>

			<p className="budget-card__headline">
				{isOver ? "Excediste el límite en" : "Te quedan"}{" "}
				<span className="budget-card__amount">{formatCOP(difference)}</span>
			</p>

			<div
				className="budget-card__bar"
				role="progressbar"
				aria-label="Presupuesto usado"
				aria-valuemin={0}
				aria-valuemax={limit}
				aria-valuenow={Math.min(spent, limit)}
				aria-valuetext={`${percentageLabel}% del límite usado`}
			>
				<span className="budget-card__fill" style={{ width: `${fillWidth}%` }} />
				{isOver && (
					<>
						<span className="budget-card__overfill" style={{ left: `${fillWidth}%` }} />
						<span className="budget-card__limit-mark" style={{ left: `${fillWidth}%` }} />
					</>
				)}
			</div>

			<div className="budget-card__legend">
				<span>
					Gastado <b className="budget-card__value">{formatCOP(spent)}</b>
				</span>
				<span>
					Límite <b className="budget-card__value">{formatCOP(limit)}</b>
				</span>
			</div>
		</section>
	);
}
