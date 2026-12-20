import { skills, type Area, type SkillId, type Text } from './cv.ts';
import type { PartId } from './parts.ts';

/** `col` 0–4 runs along the flow, `row` is the position across it (0–1). */
export type FlowNode = { id: string; col: number; row: number; label: Text | string; kind?: 'old' | 'core'; /** Makes the node selectable, see parts.ts. */ part?: PartId };
export type PanelId = Area | 'migration';
export type Panel = {
	id: PanelId;
	name: Text;
	claim: Text;
	body: Text;
	/** The part shown first. */
	start: PartId;
	nodes: FlowNode[];
	edges: [string, string][];
	skills: SkillId[];
};

const inArea = (area: Area) => skills.filter((s) => s.area === area).map((s) => s.id);

/** Systems and standards worked with. Add to this list: it feeds the first screen, the Integration view and the PDF. */
export const systems: { name: Text; items: (Text | string)[]; /** How many of the items to show on the first screen. */ lead?: number }[] = [
	{ name: { en: 'Business systems', sv: 'Affärssystem' }, items: ['SAP', 'Salesforce', 'ServiceNow', 'IFS', { en: 'Payment systems', sv: 'Betalsystem' }, { en: 'HR systems', sv: 'HR-system' }, { en: 'Legacy systems', sv: 'Äldre system' }], lead: 7 },
	{ name: { en: 'Public sector', sv: 'Offentlig sektor' }, items: ['SHS', 'iipax', 'Safelink', { en: 'Healthcare data', sv: 'Vårddata' }], lead: 2 },
	{ name: { en: 'Data', sv: 'Data' }, items: ['Snowflake', 'PostgreSQL', 'SQL Server', 'Elasticsearch'] },
	{ name: { en: 'API gateways', sv: 'API-gateways' }, items: ['Flex Gateway', { en: 'Open source gateway', sv: 'Open source-gateway' }, 'API Management'] },
	{ name: { en: 'Integration platforms', sv: 'Integrationsplattformar' }, items: ['Apache Camel', 'MuleSoft Anypoint', 'CloudHub', 'ActiveMQ', 'AMQ Broker'] },
	{ name: { en: 'Standards & formats', sv: 'Standarder & format' }, items: ['OpenAPI', 'RAML', 'XML / XSD / XSLT', 'TLS / mTLS', 'X.509'] }
];

/** Node labels are generic: what kind of thing it is. Product names belong in the part text (parts.ts). */
export const panels: Panel[] = [
	{
		id: 'integration',
		name: { en: 'Integration', sv: 'Integration' },
		claim: { en: 'I connect systems that were never built to talk', sv: 'Jag kopplar ihop system som aldrig byggts för att prata' },
		body: {
			en: 'Reusable APIs behind API gateways, and reliable messaging between business systems. I have built many integrations and worked on platforms of different sizes. The current one has hundreds.',
			sv: 'Återanvändbara API:er bakom API-gateways och pålitlig meddelandehantering mellan verksamhetssystem. Jag har byggt många integrationer och arbetat på plattformar av olika storlek. Den nuvarande har hundratals.'
		},
		start: 'gateway',
		nodes: [
			{ id: 'biz', col: 0, row: 0.14, label: { en: 'Business systems', sv: 'Affärssystem' }, part: 'business' },
			{ id: 'old', col: 0.6, row: 0.5, label: { en: 'Legacy systems', sv: 'Äldre system' } },
			{ id: 'pub', col: 0, row: 0.86, label: { en: 'Public sector', sv: 'Offentlig sektor' }, part: 'shs' },
			{ id: 'layer', col: 1.75, row: 0.5, label: { en: 'Integration layer', sv: 'Integrationslager' }, kind: 'core', part: 'engine' },
			{ id: 'gw', col: 2.7, row: 0.26, label: 'API gateway', kind: 'core', part: 'gateway' },
			{ id: 'mq', col: 2.7, row: 0.74, label: { en: 'Messaging', sv: 'Meddelanden' }, kind: 'core', part: 'broker' },
			{ id: 'app', col: 4, row: 0.14, label: { en: 'Apps', sv: 'Appar' } },
			{ id: 'part', col: 4, row: 0.5, label: { en: 'Partners', sv: 'Partner' } },
			{ id: 'int', col: 4, row: 0.86, label: { en: 'Services', sv: 'Tjänster' } }
		],
		edges: [['biz', 'layer'], ['old', 'layer'], ['pub', 'layer'], ['layer', 'gw'], ['layer', 'mq'], ['gw', 'app'], ['gw', 'part'], ['mq', 'int']],
		skills: inArea('integration')
	},
	{
		id: 'platform',
		name: { en: 'Platform', sv: 'Plattform' },
		claim: { en: 'I make the path from commit to production boring', sv: 'Jag gör vägen från commit till produktion odramatisk' },
		body: {
			en: 'Kubernetes platforms with automated pipelines, GitOps and built-in observability, so developers can help themselves. Services that live on Linux servers are managed as code with Ansible.',
			sv: 'Kubernetesplattformar med automatiserade pipelines, GitOps och inbyggd observability, så att utvecklarna kan hjälpa sig själva. Tjänster på Linuxservrar hanteras som kod med Ansible.'
		},
		start: 'cluster',
		nodes: [
			{ id: 'git', col: 0, row: 0.5, label: { en: 'Code', sv: 'Kod' } },
			{ id: 'ci', col: 1, row: 0.5, label: { en: 'Build & test', sv: 'Bygg & test' }, kind: 'core', part: 'pipeline' },
			{ id: 'nexus', col: 2, row: 0.14, label: { en: 'Artefacts', sv: 'Artefakter' }, part: 'nexus' },
			{ id: 'ans', col: 2, row: 0.86, label: 'Automation', part: 'ansible' },
			{ id: 'cd', col: 2, row: 0.5, label: 'GitOps', kind: 'core', part: 'argo' },
			{ id: 'k8s', col: 3, row: 0.5, label: 'Kubernetes', kind: 'core', part: 'cluster' },
			{ id: 'linux', col: 3, row: 0.86, label: { en: 'Servers', sv: 'Servrar' }, kind: 'core', part: 'ansible' },
			{ id: 'a', col: 4, row: 0.14, label: { en: 'Test', sv: 'Test' } },
			{ id: 'b', col: 4, row: 0.5, label: { en: 'Production', sv: 'Produktion' } },
			{ id: 'c', col: 4, row: 0.86, label: { en: 'Logs', sv: 'Loggar' }, part: 'elastic' }
		],
		edges: [['git', 'ci'], ['ci', 'cd'], ['ci', 'nexus'], ['nexus', 'k8s'], ['cd', 'k8s'], ['ans', 'linux'], ['k8s', 'a'], ['k8s', 'b'], ['k8s', 'c']],
		skills: inArea('platform')
	},
	{
		id: 'migration',
		name: { en: 'Migration', sv: 'Migrering' },
		claim: { en: 'I move live platforms to what comes next', sv: 'Jag flyttar plattformar i drift till nästa generation' },
		body: {
			en: 'Five migrations led or co-led, mostly from licensed or ageing products to open source on Kubernetes.',
			sv: 'Fem migreringar som jag lett eller drivit tillsammans med andra, främst från licensierade eller äldre produkter till öppen källkod på Kubernetes.'
		},
		start: 'toCamel',
		nodes: [
			{ id: 'o1', col: 0.8, row: 0.1, label: { en: 'Licensed integration', sv: 'Licensierad integration' }, kind: 'old', part: 'toCamel' },
			{ id: 'o2', col: 0.8, row: 0.3, label: { en: 'Vendor runtime', sv: 'Leverantörens körmiljö' }, kind: 'old', part: 'toOpenshift' },
			{ id: 'o3', col: 0.8, row: 0.5, label: { en: 'Classic broker', sv: 'Klassisk broker' }, kind: 'old', part: 'toAmq' },
			{ id: 'o4', col: 0.8, row: 0.7, label: { en: 'Simple containers', sv: 'Enkel containerdrift' }, kind: 'old', part: 'toK3s' },
			{ id: 'o5', col: 0.8, row: 0.9, label: { en: 'On-prem logging', sv: 'Loggning on-prem' }, kind: 'old', part: 'toCloud' },
			{ id: 'n1', col: 3.2, row: 0.1, label: { en: 'Open source', sv: 'Öppen källkod' }, kind: 'core', part: 'toCamel' },
			{ id: 'n2', col: 3.2, row: 0.3, label: { en: 'Shared platform', sv: 'Gemensam plattform' }, kind: 'core', part: 'toOpenshift' },
			{ id: 'n3', col: 3.2, row: 0.5, label: { en: 'Broker on Kubernetes', sv: 'Broker på Kubernetes' }, kind: 'core', part: 'toAmq' },
			{ id: 'n4', col: 3.2, row: 0.7, label: { en: 'Light Kubernetes', sv: 'Lättviktig Kubernetes' }, kind: 'core', part: 'toK3s' },
			{ id: 'n5', col: 3.2, row: 0.9, label: { en: 'Cloud logging', sv: 'Loggning i molnet' }, kind: 'core', part: 'toCloud' }
		],
		edges: [['o1', 'n1'], ['o2', 'n2'], ['o3', 'n3'], ['o4', 'n4'], ['o5', 'n5']],
		skills: ['camel', 'mulesoft', 'messaging', 'openshift', 'kubernetes', 'elastic']
	},
	{
		id: 'code',
		name: { en: 'Code & data', sv: 'Kod & data' },
		claim: { en: 'I write the code, not just the architecture', sv: 'Jag skriver koden, inte bara arkitekturen' },
		body: {
			en: 'Integration services and applications, from waiting-time data in Swedish healthcare to test tools for 5G hardware.',
			sv: 'Integrationstjänster och applikationer, från väntetidsdata i svensk sjukvård till testverktyg för 5G-hårdvara.'
		},
		start: 'java',
		nodes: [
			{ id: 'java', col: 0, row: 0.14, label: 'Java', part: 'java' },
			{ id: 'go', col: 0, row: 0.5, label: 'Go', part: 'go' },
			{ id: 'py', col: 0, row: 0.86, label: 'Python', part: 'python' },
			{ id: 'svc', col: 2, row: 0.5, label: { en: 'Services & integrations', sv: 'Tjänster & integrationer' }, kind: 'core' },
			{ id: 'db', col: 4, row: 0.26, label: { en: 'Databases', sv: 'Databaser' }, part: 'databases' },
			{ id: 'dp', col: 4, row: 0.74, label: { en: 'Data platform', sv: 'Dataplattform' }, part: 'snowflake' }
		],
		edges: [['java', 'svc'], ['go', 'svc'], ['py', 'svc'], ['svc', 'db'], ['svc', 'dp']],
		skills: inArea('code')
	},
	{
		id: 'leadership',
		name: { en: 'Leadership', sv: 'Ledarskap' },
		claim: { en: 'I turn many needs into one direction', sv: 'Jag gör många behov till en riktning' },
		body: {
			en: 'Product owner, technical lead and Scrum Master in engineering, after eight years of leading people in retail.',
			sv: 'Produktägare, teknisk ledare och Scrum Master, efter åtta år som ledare inom detaljhandeln.'
		},
		start: 'roadmap',
		nodes: [
			{ id: 'biz', col: 0, row: 0.14, label: { en: 'Business', sv: 'Verksamhet' } },
			{ id: 'dev', col: 0, row: 0.5, label: { en: 'Developers', sv: 'Utvecklare' } },
			{ id: 'sec', col: 0, row: 0.86, label: { en: 'Security', sv: 'Säkerhet' } },
			{ id: 'road', col: 1.4, row: 0.5, label: 'Roadmap', kind: 'core', part: 'roadmap' },
			{ id: 'team', col: 2.7, row: 0.5, label: { en: 'Distributed team', sv: 'Distribuerat team' }, kind: 'core', part: 'teams' },
			{ id: 'plat', col: 4, row: 0.5, label: { en: 'Shared platform', sv: 'Gemensam plattform' } }
		],
		edges: [['biz', 'road'], ['dev', 'road'], ['sec', 'road'], ['road', 'team'], ['team', 'plat']],
		skills: inArea('leadership')
	},
	{
		id: 'ai',
		name: { en: 'AI', sv: 'AI' },
		claim: { en: 'AI belongs in production when it is safe and worth its cost', sv: 'AI hör hemma i produktion när det är säkert och värt sin kostnad' },
		body: {
			en: 'This is where I am heading. I work a lot with AI and investigate how to bring it into production workflows. Much of what it needs is familiar ground: gateways, access control, automation and logging.',
			sv: 'Hit är jag på väg. Jag arbetar mycket med AI och undersöker hur det kan tas in i produktionsflöden. Mycket av det som krävs är välbekant mark: gateways, åtkomstkontroll, automation och loggning.'
		},
		start: 'aiGateway',
		nodes: [
			{ id: 'flow', col: 0, row: 0.5, label: { en: 'Workflow', sv: 'Arbetsflöde' } },
			{ id: 'gw', col: 1, row: 0.5, label: 'AI gateway', kind: 'core', part: 'aiGateway' },
			{ id: 'model', col: 2, row: 0.2, label: { en: 'AI model', sv: 'AI-modell' }, kind: 'core', part: 'aiModel' },
			{ id: 'cost', col: 2, row: 0.8, label: { en: 'Cost & logs', sv: 'Kostnad & loggar' }, kind: 'core', part: 'aiCost' },
			{ id: 'check', col: 3, row: 0.5, label: { en: 'Review', sv: 'Granskning' }, kind: 'core', part: 'aiReview' },
			{ id: 'prod', col: 4, row: 0.5, label: { en: 'Production', sv: 'Produktion' } }
		],
		edges: [['flow', 'gw'], ['gw', 'model'], ['gw', 'cost'], ['model', 'check'], ['cost', 'check'], ['check', 'prod']],
		skills: []
	}
];
