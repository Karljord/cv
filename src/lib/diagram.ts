import type { Entry, Text } from './cv.ts';

/** `col` 0–4 runs along the flow, `row` is the position across it (0–1). `core` is what Leo builds and runs. */
export type FlowNode = { id: string; col: number; row: number; label: Text; core?: boolean; /** Makes the node selectable. */ part?: PartId };

/** Systems and standards worked with. Shown on the platform page and in the PDF. */
export const systems: { name: Text; items: (Text | string)[] }[] = [
	{ name: { en: 'Business systems', sv: 'Affärssystem' }, items: ['SAP', 'Salesforce', 'ServiceNow', 'IFS', { en: 'Payment systems', sv: 'Betalsystem' }, { en: 'HR systems', sv: 'HR-system' }, { en: 'Legacy systems', sv: 'Äldre system' }] },
	{ name: { en: 'Public sector', sv: 'Offentlig sektor' }, items: ['SHS', 'iipax', 'Safelink', { en: 'Healthcare data', sv: 'Vårddata' }] },
	{ name: { en: 'Data', sv: 'Data' }, items: ['Snowflake', 'PostgreSQL', 'SQL Server', 'Elasticsearch'] },
	{ name: { en: 'API gateways', sv: 'API-gateways' }, items: ['Flex Gateway', { en: 'Open source gateway', sv: 'Open source-gateway' }, 'API Management'] },
	{ name: { en: 'Integration platforms', sv: 'Integrationsplattformar' }, items: ['Apache Camel', 'MuleSoft Anypoint', 'CloudHub', 'ActiveMQ', 'AMQ Broker'] },
	{ name: { en: 'Standards & formats', sv: 'Standarder & format' }, items: ['OpenAPI', 'RAML', 'XML / XSD / XSLT', 'TLS / mTLS', 'X.509'] }
];

/** Labels are generic: what kind of thing it is, not product names. */
export const nodes: FlowNode[] = [
	{ id: 'biz', col: 0, row: 0.14, label: { en: 'Business systems', sv: 'Affärssystem' }, part: 'business' },
	{ id: 'old', col: 0.6, row: 0.5, label: { en: 'Legacy systems', sv: 'Äldre system' } },
	{ id: 'pub', col: 0, row: 0.86, label: { en: 'Public sector', sv: 'Offentlig sektor' }, part: 'shs' },
	{ id: 'layer', col: 1.75, row: 0.5, label: { en: 'Integration layer', sv: 'Integrationslager' }, core: true, part: 'engine' },
	{ id: 'gw', col: 2.7, row: 0.26, label: { en: 'API gateway', sv: 'API-gateway' }, core: true, part: 'gateway' },
	{ id: 'mq', col: 2.7, row: 0.74, label: { en: 'Messaging', sv: 'Meddelanden' }, core: true, part: 'broker' },
	{ id: 'app', col: 4, row: 0.14, label: { en: 'Apps', sv: 'Appar' } },
	{ id: 'part', col: 4, row: 0.5, label: { en: 'Partners', sv: 'Partner' } },
	{ id: 'int', col: 4, row: 0.86, label: { en: 'Services', sv: 'Tjänster' } }
];

export const edges: [string, string][] = [['biz', 'layer'], ['old', 'layer'], ['pub', 'layer'], ['layer', 'gw'], ['layer', 'mq'], ['gw', 'app'], ['gw', 'part'], ['mq', 'int']];

/** The text behind each selectable part. Product names belong here. `why` is optional: add the reason it was chosen and it shows up. */
type Part = { title: Text | string; what: Text; did: Text; why?: Text; stack: string[]; entries: Entry['id'][] };

const partTexts = {
	business: {
		title: 'SAP, Salesforce, ServiceNow, IFS',
		what: { en: 'The systems a business runs on: finance, orders, customers, service and maintenance. Often they own the truth that others need.', sv: 'Systemen som verksamheten vilar på: ekonomi, order, kunder, service och underhåll. Ofta äger de sanningen som andra behöver.' },
		did: { en: 'Mapped data between SAP, Salesforce and other critical systems to one canonical model, so each API speaks the language of the business rather than of one system. I have also integrated with ServiceNow and IFS.', sv: 'Kartlade data mellan SAP, Salesforce och andra kritiska system mot en kanonisk modell, så att API:erna talar verksamhetens språk och inte ett enskilt systems. Jag har även integrerat med ServiceNow och IFS.' },
		stack: ['OpenAPI', 'API Management', 'Snowflake', 'Postman'],
		entries: ['energy']
	},
	shs: {
		title: 'SHS / Safelink',
		what: { en: 'SHS is the Swedish public sector’s standard for exchanging messages securely between organisations. Safelink is a product that implements it.', sv: 'SHS är den svenska offentliga sektorns standard för säkert meddelandeutbyte mellan organisationer. Safelink är en produkt som implementerar den.' },
		did: { en: 'Maintain and support SHS and Safelink as part of the organisation’s integration platform.', sv: 'Förvaltar och supportar SHS och Safelink som en del av organisationens integrationsplattform.' },
		stack: ['SHS', 'Safelink', 'mTLS', 'RHEL'],
		entries: ['public']
	},
	engine: {
		title: 'Apache Camel / MuleSoft',
		what: { en: 'The integration layer: routes messages, transforms formats and exposes systems as APIs.', sv: 'Integrationslagret: dirigerar meddelanden, omvandlar format och gör systemen tillgängliga som API:er.' },
		did: { en: 'Built Mule 4 applications and Camel integrations, run the platforms they live on, and am now part of replacing MuleSoft Anypoint with Camel on Quarkus.', sv: 'Har byggt Mule 4-applikationer och Camel-integrationer, driver plattformarna de körs på och är nu med och ersätter MuleSoft Anypoint med Camel på Quarkus.' },
		stack: ['Apache Camel', 'Quarkus', 'Mule 4', 'RAML', 'Java', 'XSLT'],
		entries: ['public', 'retailtech', 'health']
	},
	broker: {
		title: 'AMQ Broker',
		what: { en: 'Queues and topics between systems. Messages wait safely when a receiver is slow or down, so one system’s problem doesn’t spread to the next.', sv: 'Köer och topics mellan system. Meddelanden väntar säkert när en mottagare är långsam eller nere, så att problem i ett system inte sprider sig till nästa.' },
		did: { en: 'Responsible, with the team, for migrating ActiveMQ Classic to AMQ Broker on OpenShift.', sv: 'Ansvarig, tillsammans med teamet, för migreringen från ActiveMQ Classic till AMQ Broker på OpenShift.' },
		stack: ['AMQ Broker', 'ActiveMQ', 'OpenShift', 'mTLS'],
		entries: ['public']
	},
	gateway: {
		title: 'API gateway',
		what: { en: 'The single way in. Handles access, traffic rules and certificates before a call reaches a service.', sv: 'En gemensam väg in. Hanterar åtkomst, trafikregler och certifikat innan ett anrop når en tjänst.' },
		did: { en: 'Run Flex Gateway, and am part of the move to an open source API gateway as MuleSoft Anypoint is replaced.', sv: 'Driver Flex Gateway och är med i övergången till en open source-baserad API-gateway när MuleSoft Anypoint ersätts.' },
		stack: ['Flex Gateway', 'Open source gateway', 'TLS / mTLS', 'OpenShift'],
		entries: ['public']
	}
} satisfies Record<string, Part>;

export type PartId = keyof typeof partTexts;
export const parts: Record<PartId, Part> = partTexts;
