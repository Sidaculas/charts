import { use } from "react";
import { data } from "../../lib/data";
import {
	AreaChart,
	CartesianGrid,
	ResponsiveContainer,
	XAxis,
	Area,
	YAxis,
	Tooltip,
	Legend,
} from "recharts";

const AreaChartComponent = () => {
	const salesData = use(data);

	return (
		<div style={{ width: "100%" }}>
			<h2>Showing Revenue Trend</h2>
			<div style={{ width: "100%", height: 400 }}>
				<ResponsiveContainer width="100%" height="100%">
					<AreaChart width={500} height={400} data={salesData}>
						<CartesianGrid strokeDasharray="3 3" />
						<XAxis dataKey="month" />
						<YAxis />
						<Tooltip />
						<Legend />
						<Area
							type="monotone"
							dataKey="revenue"
							stroke="#8884d8"
							fill="#8884d8"
						/>
					</AreaChart>
				</ResponsiveContainer>
			</div>
		</div>
	);
};

export default AreaChartComponent;
