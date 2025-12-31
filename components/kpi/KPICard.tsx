const KPICard = ({ title, value }: { title: string; value: number }) => {
	return (
		<div>
			<h4 className='font-light text-md mb-6'>{title}</h4>
			<p className='text-6xl font-semibold opacity-90'>{value}</p>
		</div>
	)
}

export default KPICard
