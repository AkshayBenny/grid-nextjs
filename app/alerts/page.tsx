import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'

import { Alert, alerts } from '@/data'
import { DataTable } from './data-table'
import { columns } from './columns'

const getAlertsData = async (): Promise<Alert[]> => {
	return alerts
}

const AlertsPage = async () => {
	const data = await getAlertsData()
	return (
		<main>
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem>
						<BreadcrumbLink href='/'>Dashboard</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbLink href='/alerts'>Alerts</BreadcrumbLink>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>
			<DataTable
				columns={columns}
				data={data}
			/>
		</main>
	)
}

export default AlertsPage
