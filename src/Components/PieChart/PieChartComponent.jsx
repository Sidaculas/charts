import React, { use } from "react";
import {
	Cell,
	Legend,
	Pie,
	PieChart,
	ResponsiveContainer,
	Tooltip,
} from "recharts";
import { data } from "../../lib/data";

const PieChartComponent = () => {
	const salesData = use(data);

	// Colors for pie slices
	const COLORS = [
		"#8884d8",
		"#82ca9d",
		"#ffc658",
		"#ff8042",
		"#8dd1e1",
		"#d0ed57",
	];

	// Custom label for second chart
	const renderCustomizedLabel = ({
		cx,
		cy,
		midAngle,
		innerRadius,
		outerRadius,
		name,
		percent,
	}) => {
		const RADIAN = Math.PI / 180;
		const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
		const x = cx + radius * Math.cos(-midAngle * RADIAN);
		const y = cy + radius * Math.sin(-midAngle * RADIAN);

		return (
			<text
				x={x}
				y={y}
				fill="oklch(28.2% 0.091 267.935)"
				textAnchor="middle"
				dominantBaseline="central"
				fontSize={14}
				fontWeight={600}
			>
				{`${name} ${(percent * 100).toFixed(1)}%`}
			</text>
		);
	};

	return (
		<div style={{ width: "100%", height: "100%" }}>
			<h2 style={{ textAlign: "center", marginBottom: "20px" }}>
				Customer Distribution
			</h2>

			{/* First Pie Chart */}
			<div style={{ width: "100%", height: 400, marginBottom: "40px" }}>
				<ResponsiveContainer width="100%" height="100%">
					<PieChart>
						<Pie
							data={salesData}
							dataKey="customers"
							nameKey="month"
							cx="50%"
							cy="50%"
							label
						>
							{salesData.map((entry, index) => (
								<Cell
									key={`cell-${index}`}
									fill={COLORS[index % COLORS.length]}
								/>
							))}
						</Pie>
						<Tooltip />
						<Legend />
					</PieChart>
				</ResponsiveContainer>
			</div>

			{/* Second Pie Chart */}
			<div style={{ width: "100%", height: 400 }}>
				<ResponsiveContainer width="100%" height="100%">
					<PieChart>
						<Pie
							data={salesData}
							dataKey="customers"
							nameKey="month"
							cx="50%"
							cy="50%"
							outerRadius={140}
							innerRadius={80}
							label={renderCustomizedLabel}
							labelLine={false}
						>
							{salesData.map((entry, index) => (
								<Cell
									key={`cell-${index}`}
									fill={COLORS[index % COLORS.length]}
								/>
							))}
						</Pie>
						<Tooltip
							formatter={(value) => `${value} customers`}
							labelFormatter={(label) => `Month: ${label}`}
						/>
						<Legend />
					</PieChart>
				</ResponsiveContainer>
			</div>
		</div>
	);
};

export default PieChartComponent;
