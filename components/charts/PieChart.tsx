'use client'

import * as React from 'react'
import { Pie, PieChart } from 'recharts'
import {
	ChartContainer,
	ChartStyle,
	ChartTooltip,
	ChartTooltipContent,
	type ChartConfig,
} from '@/components/ui/chart'
import { alerts } from '@/data'

const pieChartData = [
	{
		name: 'High',
		value: alerts.filter((alert) => alert.severity === 'High').length,
		fill: 'var(--chart-1)',
	},
	{
		name: 'Medium',
		value: alerts.filter((alert) => alert.severity === 'Medium').length,
		fill: 'var(--chart-2)',
	},
	{
		name: 'Low',
		value: alerts.filter((alert) => alert.severity === 'Low').length,
		fill: 'var(--chart-3)',
	},
]

const chartConfig = {
	High: { label: 'High', color: 'var(--color-high)' },
	Medium: { label: 'Medium', color: 'var(--color-medium)' },
	Low: { label: 'Low', color: 'var(--color-low)' },
} satisfies ChartConfig

export function AppPieChart() {
	const id = 'pie-alerts'

	return (
		<>
			<ChartStyle
				id={id}
				config={chartConfig}
			/>
			<h1 className='font-light text-md mb-6'>
				Alert Severity Distribution
			</h1>

			<ChartContainer
				id={id}
				config={chartConfig}
				className='mx-auto aspect-square w-full max-w-2xl'>
				<PieChart>
					<ChartTooltip
						cursor={false}
						content={<ChartTooltipContent hideLabel />}
					/>
					<Pie
						data={pieChartData}
						dataKey='value'
						nameKey='name'
						innerRadius={160}
						strokeWidth={5}
					/>
				</PieChart>
			</ChartContainer>
		</>
	)
}

export default AppPieChart
