import React, { use } from "react";
import {
	Bar,
	BarChart,
	CartesianGrid,
	Legend,
	Rectangle,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from "recharts";
import { data } from "../../lib/data";

const BarChartComponent = () => {
	const salesData = use(data);
	return (
		<div style={{ width: "100%" }}>
			<h2>Sales & Revenue</h2>
			<div style={{ width: "100%", height: 400 }}>
				<ResponsiveContainer height="100%" width="100%">
					<BarChart data={salesData}>
						<CartesianGrid strokeDasharray="3 3" />
						<XAxis dataKey="month" />
						<YAxis />
						<Tooltip />
						<Legend />

						<Bar
							dataKey="sales"
							fill="#8884d8"
							activeBar={<Rectangle fill="pink" stroke="blue" />}
						/>
						<Bar
							dataKey="revenue"
							fill="#82ca9d"
							activeBar={<Rectangle fill="gold" stroke="purple" />}
						/>
					</BarChart>
				</ResponsiveContainer>
			</div>
		</div>
	);
};

export default BarChartComponent;
