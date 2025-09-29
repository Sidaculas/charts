import { Suspense } from "react";
import "./App.css";

import AreaChartComponent from "./Components/AreaChart/AreaChartComponent";
import LineChartComponent from "./Components/LineChart/LineChartComponent";
import BarChartComponent from "./Components/BarChart/BarChartComponent";
import PieChartComponent from "./Components/PieChart/PieChartComponent";
import logo from "./assets/logo.svg";

function App() {
	return (
		<>
			<header className="dashboard-header">
				<img className="cool-icon" src={logo} alt="" />

				<h1>Sales Data Dashboard</h1>
			</header>
			<hr />

			<main className="main-container">
				<section className="div1">
					<Suspense fallback={<p>Loading...</p>}>
						<PieChartComponent />
					</Suspense>
				</section>
				<section className="div2">
					<Suspense fallback={<p>Loading...</p>}>
						<BarChartComponent />
					</Suspense>
				</section>
				<section className="div4">
					<Suspense fallback={<p>Loading...</p>}>
						<AreaChartComponent />
					</Suspense>
				</section>

				<section className="div3">
					<Suspense fallback={<p>Loading...</p>}>
						<LineChartComponent />
					</Suspense>
				</section>
			</main>
		</>
	);
}

export default App;
