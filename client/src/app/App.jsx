import AppLayout from "./layout/AppLayout/AppLayout";
import DashboardPage from "../features/dashboard/DashboardPage/DashboardPage";

const currentUser = { name: "Ana Gómez" };

export default function App() {
	return (
		<AppLayout user={currentUser}>
			<DashboardPage />
		</AppLayout>
	);
}
