import AppBarChart from '@/components/charts/BarChart'
import { AppPieChart } from '@/components/charts/PieChart'
import KPICard from '@/components/kpi/KPICard'
import { alerts } from '@/data'

export default function Home() {
	const totalAlerts = alerts.length
	const highSeverityAlerts = alerts.filter(
		(alert) => alert.severity.toLowerCase() === 'high'
	).length
	const openAlerts = alerts.filter(
		(alert) => alert.status.toLowerCase() === 'open'
	).length
	const resolvedAlerts = alerts.filter(
		(alert) => alert.status.toLowerCase() === 'resolved'
	).length
	return (
		<div className='h-screen grid grid-cols-1 lg:grid-cols-4  gap-4'>
			<div className='p-4 rounded-lg col-span-1 bg-slate-100'>
				<KPICard
					value={totalAlerts}
					title='Total Alerts'
				/>
			</div>
			<div className='p-4 rounded-lg col-span-1 bg-slate-100'>
				<KPICard
					value={highSeverityAlerts}
					title='High Severity Alerts'
				/>
			</div>
			<div className='p-4 rounded-lg col-span-1 bg-slate-100'>
				<KPICard
					value={openAlerts}
					title='Open Alerts'
				/>
			</div>
			<div className='p-4 rounded-lg col-span-1 bg-slate-100'>
				<KPICard
					value={resolvedAlerts}
					title='Resolved Alerts'
				/>
			</div>
			<div className='p-4 rounded-lg col-span-1 lg:col-span-2 bg-slate-100'>
				<AppBarChart />
			</div>
			<div className='p-4 rounded-lg col-span-1 lg:col-span-2 bg-slate-100'>
				<AppPieChart />
			</div>
			<div className='p-4 rounded-lg col-span-1 lg:col-span-4 bg-slate-100'>
				Recent High Severity Alerts (list of 5, clickable rows)
			</div>
		</div>
	)
}
