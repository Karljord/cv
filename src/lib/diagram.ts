import type { Text } from './cv.ts';

/** `col` 0–4 runs along the flow, `row` is the position across it (0–1). `core` is what Leo builds and runs. */
export type FlowNode = { id: string; col: number; row: number; label: Text; core?: boolean };

/** Systems and standards worked with. Shown on the skills page and in the PDF. */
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
	{ id: 'biz', col: 0, row: 0.14, label: { en: 'Business systems', sv: 'Affärssystem' } },
	{ id: 'old', col: 0.6, row: 0.5, label: { en: 'Legacy systems', sv: 'Äldre system' } },
	{ id: 'pub', col: 0, row: 0.86, label: { en: 'Public sector', sv: 'Offentlig sektor' } },
	{ id: 'layer', col: 1.75, row: 0.5, label: { en: 'Integration layer', sv: 'Integrationslager' }, core: true },
	{ id: 'gw', col: 2.7, row: 0.26, label: { en: 'API gateway', sv: 'API-gateway' }, core: true },
	{ id: 'mq', col: 2.7, row: 0.74, label: { en: 'Messaging', sv: 'Meddelanden' }, core: true },
	{ id: 'app', col: 4, row: 0.14, label: { en: 'Apps', sv: 'Appar' } },
	{ id: 'part', col: 4, row: 0.5, label: { en: 'Partners', sv: 'Partner' } },
	{ id: 'int', col: 4, row: 0.86, label: { en: 'Services', sv: 'Tjänster' } }
];

export const edges: [string, string][] = [['biz', 'layer'], ['old', 'layer'], ['pub', 'layer'], ['layer', 'gw'], ['layer', 'mq'], ['gw', 'app'], ['gw', 'part'], ['mq', 'int']];
