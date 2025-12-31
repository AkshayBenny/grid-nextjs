'use client'
import {
	ChartContainer,
	ChartLegend,
	ChartLegendContent,
	ChartTooltip,
	ChartTooltipContent,
	type ChartConfig,
} from '@/components/ui/chart'
import { alertTrends } from '@/data'
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'

const chartConfig = {
	high: {
		label: 'High',
		color: 'var(--chart-1)',
	},
	medium: {
		label: 'Medium',
		color: 'var(--chart-5)',
	},
	low: {
		label: 'Low',
		color: 'var(--chart-4)',
	},
} satisfies ChartConfig

const AppBarChart = () => {
	return (
		<>
			<h1 className='font-light text-md m b-6'>Alert Trends</h1>
			<ChartContainer
				config={chartConfig}
				className='min-h-50 w-full'>
				<BarChart
					accessibilityLayer
					data={alertTrends}>
					<CartesianGrid vertical={false} />
					<XAxis
						dataKey='date'
						tickLine={false}
						tickMargin={10}
						axisLine={false}
					/>
					<YAxis
						tickLine={false}
						tickMargin={10}
						axisLine={false}
					/>
					<ChartTooltip content={<ChartTooltipContent />} />
					<ChartLegend content={<ChartLegendContent />} />

					<Bar
						dataKey='high'
						fill='var(--color-high)'
						radius={4}
					/>
					<Bar
						dataKey='medium'
						fill='var(--color-medium)'
						radius={4}
					/>
					<Bar
						dataKey='low'
						fill='var(--color-low)'
						radius={4}
					/>
				</BarChart>
			</ChartContainer>
		</>
	)
}

export default AppBarChart
