import { useState, useEffect } from "react";
import PageHeader from "../../../shared/components/PageHeader/PageHeader";
import BudgetCard from "../../budget/BudgetCard/BudgetCard";
import MonthTotals from "../MonthTotals/MonthTotals";

export default function DashboardPage() {
	const [dashboardData, setDashboardData] = useState(null);
	const [isLoading, setIsLoading] = useState(true);
	const [hasError, setHasError] = useState(false);

	useEffect(() => {
		let ignore = false;

		async function loadDashboard() {
			try {
				const response = await fetch("/mocks/dashboard.json");
				if (!response.ok) {
					throw new Error(`HTTP ${response.status}`);
				}
				const body = await response.json();
				if (!ignore) {
					setDashboardData(body.data);
					setIsLoading(false);
				}
			} catch {
				if (!ignore) {
					setHasError(true);
					setIsLoading(false);
				}
			}
		}

		loadDashboard();
		return () => {
			ignore = true;
		};
	}, []);

	if (isLoading) {
		return <p>Cargando tu resumen…</p>;
	}

	if (hasError) {
		return <p role="alert">No pudimos cargar tu resumen.</p>;
	}

	const firstName = dashboardData.user.name.split(" ")[0];

	return (
		<>
			<PageHeader eyebrow="Resumen mensual" title={`Hola, ${firstName}`} />
			<BudgetCard limit={dashboardData.budget.limit} spent={dashboardData.budget.spent} />
			<MonthTotals income={dashboardData.totals.income} expense={dashboardData.totals.expense} />
		</>
	);
}
