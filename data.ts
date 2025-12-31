// ---------------------------------------
// 📍 ALERTS DATA (CORE DOMAIN DATA)
// ---------------------------------------
export type Alert = {
	id: string
	title: string
	description: string
	severity: 'High' | 'Medium' | 'Low'
	status: 'Open' | 'Investigating' | 'Resolved'
	sourceSystem: string
	assignedTeam: string
	createdAt: string
	lastUpdatedAt: string
}

export const alerts: Alert[] = [
	{
		id: 'ALERT-1006',
		title: 'High Frequency Trading Anomaly',
		description: 'Rapid trade execution detected outside normal hours.',
		severity: 'High',
		status: 'Open',
		sourceSystem: 'Market Surveillance',
		assignedTeam: 'Risk Operations',
		createdAt: '2025-01-21T09:00:00Z',
		lastUpdatedAt: '2025-01-21T09:00:00Z',
	},
	{
		id: 'ALERT-1007',
		title: 'New Account Screening Match',
		description: 'Customer name matched against PEP list.',
		severity: 'Medium',
		status: 'Investigating',
		sourceSystem: 'KYC Engine',
		assignedTeam: 'Compliance',
		createdAt: '2025-01-21T11:20:00Z',
		lastUpdatedAt: '2025-01-21T13:00:00Z',
	},
	{
		id: 'ALERT-1008',
		title: 'System Patch Delay',
		description: 'Critical security patch not applied within 48 hours.',
		severity: 'High',
		status: 'Open',
		sourceSystem: 'Vulnerability Scanner',
		assignedTeam: 'Security',
		createdAt: '2025-01-22T08:15:00Z',
		lastUpdatedAt: '2025-01-22T08:15:00Z',
	},
	{
		id: 'ALERT-1009',
		title: 'Employee Training Overdue',
		description: 'Anti-Money Laundering module not completed by deadline.',
		severity: 'Low',
		status: 'Resolved',
		sourceSystem: 'HR Portal',
		assignedTeam: 'Risk Management',
		createdAt: '2025-01-22T10:00:00Z',
		lastUpdatedAt: '2025-01-23T09:00:00Z',
	},
	{
		id: 'ALERT-1010',
		title: 'SQL Injection Attempt',
		description: 'Malicious payload detected in login form.',
		severity: 'High',
		status: 'Investigating',
		sourceSystem: 'Web Application Firewall',
		assignedTeam: 'Security',
		createdAt: '2025-01-23T14:30:00Z',
		lastUpdatedAt: '2025-01-23T14:45:00Z',
	},
	{
		id: 'ALERT-1011',
		title: 'Stale Data in Reporting Vault',
		description: 'Data refresh failed for the last 24 hours.',
		severity: 'Medium',
		status: 'Open',
		sourceSystem: 'Data Warehouse',
		assignedTeam: 'Risk Operations',
		createdAt: '2025-01-23T16:00:00Z',
		lastUpdatedAt: '2025-01-23T16:00:00Z',
	},
	{
		id: 'ALERT-1012',
		title: 'Unusual Offshore Transfer',
		description: 'Large transfer to high-risk jurisdiction.',
		severity: 'High',
		status: 'Investigating',
		sourceSystem: 'Swift Monitor',
		assignedTeam: 'Compliance',
		createdAt: '2025-01-24T09:10:00Z',
		lastUpdatedAt: '2025-01-24T10:00:00Z',
	},
	{
		id: 'ALERT-1013',
		title: 'Failed Backup Job',
		description: 'Nightly backup for Server-42 failed.',
		severity: 'Medium',
		status: 'Resolved',
		sourceSystem: 'Infrastructure Monitor',
		assignedTeam: 'Security',
		createdAt: '2025-01-24T03:00:00Z',
		lastUpdatedAt: '2025-01-24T07:30:00Z',
	},
	{
		id: 'ALERT-1014',
		title: 'Password Spray Attack',
		description: 'Multiple failed logins across different accounts.',
		severity: 'High',
		status: 'Open',
		sourceSystem: 'Identity & Access Management',
		assignedTeam: 'Security',
		createdAt: '2025-01-24T22:15:00Z',
		lastUpdatedAt: '2025-01-24T22:15:00Z',
	},
	{
		id: 'ALERT-1015',
		title: 'Duplicate Vendor Payment',
		description: 'Potential duplicate payment detected for invoice #998.',
		severity: 'Low',
		status: 'Open',
		sourceSystem: 'Accounts Payable',
		assignedTeam: 'Vendor Risk',
		createdAt: '2025-01-25T11:45:00Z',
		lastUpdatedAt: '2025-01-25T11:45:00Z',
	},
	{
		id: 'ALERT-1016',
		title: 'Unauthorized API Access',
		description: 'Invalid API key used 500+ times in 1 minute.',
		severity: 'High',
		status: 'Investigating',
		sourceSystem: 'API Gateway',
		assignedTeam: 'Security',
		createdAt: '2025-01-25T13:20:00Z',
		lastUpdatedAt: '2025-01-25T14:00:00Z',
	},
	{
		id: 'ALERT-1017',
		title: 'Late Regulatory Disclosure',
		description: 'Quarterly disclosure filed 2 hours late.',
		severity: 'Medium',
		status: 'Resolved',
		sourceSystem: 'Compliance Scheduler',
		assignedTeam: 'Compliance',
		createdAt: '2025-01-25T15:00:00Z',
		lastUpdatedAt: '2025-01-26T09:00:00Z',
	},
	{
		id: 'ALERT-1018',
		title: 'Server CPU Overload',
		description: 'Primary database reaching 99% utilization.',
		severity: 'Medium',
		status: 'Open',
		sourceSystem: 'Infrastructure Monitor',
		assignedTeam: 'Risk Operations',
		createdAt: '2025-01-26T10:30:00Z',
		lastUpdatedAt: '2025-01-26T10:30:00Z',
	},
	{
		id: 'ALERT-1019',
		title: 'Phishing Email Reported',
		description: 'User reported suspicious link in HR email.',
		severity: 'High',
		status: 'Investigating',
		sourceSystem: 'Email Gateway',
		assignedTeam: 'Security',
		createdAt: '2025-01-26T12:00:00Z',
		lastUpdatedAt: '2025-01-26T12:30:00Z',
	},
	{
		id: 'ALERT-1020',
		title: 'Missing KYC Documents',
		description: 'Onboarding docs missing for corporate client.',
		severity: 'Low',
		status: 'Open',
		sourceSystem: 'KYC Engine',
		assignedTeam: 'Compliance',
		createdAt: '2025-01-26T14:15:00Z',
		lastUpdatedAt: '2025-01-26T14:15:00Z',
	},
	{
		id: 'ALERT-1021',
		title: 'Bulk Data Export',
		description: 'Large CRM export by unauthorized role.',
		severity: 'High',
		status: 'Open',
		sourceSystem: 'CRM Auditor',
		assignedTeam: 'Risk Management',
		createdAt: '2025-01-27T08:45:00Z',
		lastUpdatedAt: '2025-01-27T08:45:00Z',
	},
	{
		id: 'ALERT-1022',
		title: 'Database Replication Lag',
		description: 'Secondary DB is 15 minutes behind primary.',
		severity: 'Low',
		status: 'Resolved',
		sourceSystem: 'Data Warehouse',
		assignedTeam: 'Risk Operations',
		createdAt: '2025-01-27T10:00:00Z',
		lastUpdatedAt: '2025-01-27T11:00:00Z',
	},
	{
		id: 'ALERT-1023',
		title: 'Wire Transfer Limit Exceeded',
		description: 'Attempted transfer exceeds daily threshold.',
		severity: 'High',
		status: 'Investigating',
		sourceSystem: 'Transaction Monitoring Engine',
		assignedTeam: 'Risk Operations',
		createdAt: '2025-01-27T13:20:00Z',
		lastUpdatedAt: '2025-01-27T13:45:00Z',
	},
	{
		id: 'ALERT-1024',
		title: 'Invalid SSL Certificate',
		description: 'Customer portal certificate expiring in 24 hours.',
		severity: 'Medium',
		status: 'Open',
		sourceSystem: 'Vulnerability Scanner',
		assignedTeam: 'Security',
		createdAt: '2025-01-28T09:00:00Z',
		lastUpdatedAt: '2025-01-28T09:00:00Z',
	},
	{
		id: 'ALERT-1025',
		title: 'Account Takeover Suspected',
		description: 'Login from new device and immediate password change.',
		severity: 'High',
		status: 'Open',
		sourceSystem: 'Identity & Access Management',
		assignedTeam: 'Security',
		createdAt: '2025-01-28T11:30:00Z',
		lastUpdatedAt: '2025-01-28T11:30:00Z',
	},
	{
		id: 'ALERT-1026',
		title: 'Vendor License Expiring',
		description: 'SaaS license for RiskTool expires in 7 days.',
		severity: 'Low',
		status: 'Open',
		sourceSystem: 'Vendor Governance System',
		assignedTeam: 'Vendor Risk',
		createdAt: '2025-01-28T15:00:00Z',
		lastUpdatedAt: '2025-01-28T15:00:00Z',
	},
	{
		id: 'ALERT-1027',
		title: 'Market Data Feed Down',
		description: 'Bloomberg data feed latency exceeding 5s.',
		severity: 'Medium',
		status: 'Investigating',
		sourceSystem: 'Market Surveillance',
		assignedTeam: 'Risk Operations',
		createdAt: '2025-01-29T08:30:00Z',
		lastUpdatedAt: '2025-01-29T08:45:00Z',
	},
	{
		id: 'ALERT-1028',
		title: 'Inconsistent Audit Logs',
		description: 'Gaps detected in transaction log sequence.',
		severity: 'High',
		status: 'Open',
		sourceSystem: 'Transaction Monitoring Engine',
		assignedTeam: 'Risk Management',
		createdAt: '2025-01-29T10:15:00Z',
		lastUpdatedAt: '2025-01-29T10:15:00Z',
	},
	{
		id: 'ALERT-1029',
		title: 'Unauthorized Software Installed',
		description: 'Crypto miner detected on dev workstation.',
		severity: 'High',
		status: 'Resolved',
		sourceSystem: 'Vulnerability Scanner',
		assignedTeam: 'Security',
		createdAt: '2025-01-29T14:00:00Z',
		lastUpdatedAt: '2025-01-29T16:30:00Z',
	},
	{
		id: 'ALERT-1030',
		title: 'Internal Policy Violation',
		description: 'Employee shared confidential file on Slack.',
		severity: 'Medium',
		status: 'Investigating',
		sourceSystem: 'Identity & Access Management',
		assignedTeam: 'Compliance',
		createdAt: '2025-01-30T09:20:00Z',
		lastUpdatedAt: '2025-01-30T10:00:00Z',
	},
	{
		id: 'ALERT-1031',
		title: 'Negative News Match',
		description: 'High-profile client mentioned in fraud probe.',
		severity: 'Medium',
		status: 'Open',
		sourceSystem: 'KYC Engine',
		assignedTeam: 'Compliance',
		createdAt: '2025-01-30T11:45:00Z',
		lastUpdatedAt: '2025-01-30T11:45:00Z',
	},
	{
		id: 'ALERT-1032',
		title: 'Cloud Storage Misconfiguration',
		description: 'S3 bucket set to public read access.',
		severity: 'High',
		status: 'Open',
		sourceSystem: 'Vulnerability Scanner',
		assignedTeam: 'Security',
		createdAt: '2025-01-30T13:00:00Z',
		lastUpdatedAt: '2025-01-30T13:00:00Z',
	},
	{
		id: 'ALERT-1033',
		title: 'Delayed Settlement',
		description: 'Batch settlement failed for regional trades.',
		severity: 'Low',
		status: 'Resolved',
		sourceSystem: 'Market Surveillance',
		assignedTeam: 'Risk Operations',
		createdAt: '2025-01-30T18:00:00Z',
		lastUpdatedAt: '2025-01-31T08:00:00Z',
	},
	{
		id: 'ALERT-1034',
		title: 'Privilege Escalation Alert',
		description: 'Standard user account granted Admin rights.',
		severity: 'High',
		status: 'Investigating',
		sourceSystem: 'Identity & Access Management',
		assignedTeam: 'Security',
		createdAt: '2025-01-31T09:45:00Z',
		lastUpdatedAt: '2025-01-31T10:15:00Z',
	},
	{
		id: 'ALERT-1035',
		title: 'Vendor Financial Rating Drop',
		description: 'Core vendor rating downgraded by Moodys.',
		severity: 'Medium',
		status: 'Open',
		sourceSystem: 'Vendor Governance System',
		assignedTeam: 'Vendor Risk',
		createdAt: '2025-01-31T12:00:00Z',
		lastUpdatedAt: '2025-01-31T12:00:00Z',
	},
]

// ---------------------------------------
// 📍 GOVERNANCE DATA
// ---------------------------------------
export type GovernanceItem = {
	id: string
	policyName: string
	status: 'Compliant' | 'Pending Review' | 'Non-Compliant'
	lastReviewed: string
	ownerTeam: string
}

export const governanceItems: GovernanceItem[] = [
	{
		id: 'GOV-001',
		policyName: 'Data Retention Policy',
		status: 'Compliant',
		lastReviewed: '2025-01-05',
		ownerTeam: 'Legal & Compliance',
	},
	{
		id: 'GOV-002',
		policyName: 'Third-Party Risk Assessment',
		status: 'Pending Review',
		lastReviewed: '2024-12-10',
		ownerTeam: 'Vendor Risk',
	},
	{
		id: 'GOV-003',
		policyName: 'Information Security Policy',
		status: 'Non-Compliant',
		lastReviewed: '2025-01-02',
		ownerTeam: 'Security',
	},
]

// ---------------------------------------
// 📍 USER DATA (FOR ROLE BASED UI)
// ---------------------------------------
export type User = {
	id: string
	name: string
	role: 'Admin' | 'Viewer'
	team: string
}

export const currentUser: User = {
	id: 'USER-001',
	name: 'Akshay Benny',
	role: 'Admin', // change to "Viewer" to test RBAC
	team: 'Risk Operations',
}

// ---------------------------------------
// 📍 DASHBOARD CHART DATA (TRENDS)
// ---------------------------------------
export const alertTrends = [
	{ date: '2025-01-16', high: 2, medium: 3, low: 1 },
	{ date: '2025-01-17', high: 1, medium: 4, low: 2 },
	{ date: '2025-01-18', high: 3, medium: 2, low: 3 },
	{ date: '2025-01-19', high: 4, medium: 3, low: 1 },
	{ date: '2025-01-20', high: 1, medium: 5, low: 2 },
	{ date: '2025-01-21', high: 2, medium: 4, low: 1 },
	{ date: '2025-01-22', high: 3, medium: 3, low: 2 },
]
