import React, { use } from "react";
import { data } from "../../lib/data";
import {
	CartesianGrid,
	Legend,
	Line,
	LineChart,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from "recharts";

const LineChartComponent = () => {
	const salesData = use(data);
	return (
		<div style={{ width: "100%" }}>
			<h2>Sales VS Revenue</h2>
			<div style={{ width: "100%", height: 400 }}>
				<ResponsiveContainer height="100%" width="100%">
					<LineChart
						margin={{
							top: 5,
							right: 30,
							left: 20,
							bottom: 5,
						}}
						data={salesData}
					>
						<CartesianGrid strokeDasharray="3 3" />
						<XAxis dataKey="month" />
						<YAxis />

						<Tooltip />
						<Legend />
						<Line
							type="monotone"
							dataKey="revenue"
							stroke="#8884d8"
							activeDot={{ r: 8 }}
							strokeWidth={2}
						/>
						<Line
							type="monotone"
							dataKey="sales"
							stroke="#82ca9d"
							strokeWidth={2}
						/>
					</LineChart>
				</ResponsiveContainer>
			</div>
		</div>
	);
};

export default LineChartComponent;
