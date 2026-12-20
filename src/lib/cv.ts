/**
 * All CV content lives here, in English and Swedish.
 * Edit this file to update the site.
 */
export type Lang = 'en' | 'sv';
export type Text = Record<Lang, string>;

/** "Today" for ongoing entries. Bump when you update the CV. */
export const AS_OF = '2026-12';

export const person = {
	name: 'Leo Jordansson',
	email: 'leo.jordansson@proto.me',
	title: 'Integration Consultant',
	approach: 'Forward Deployed Engineering',
	focus: { en: 'Specialised in API gateways, Kubernetes and platform engineering', sv: 'Specialiserad på API-gateways, Kubernetes och plattformsutveckling' },
	next: { en: 'Safe, cost-effective AI in production.', sv: 'Säker, kostnadseffektiv AI i produktion.' },
	place: { en: 'Karlstad, Sweden', sv: 'Karlstad' },
	pitch: {
		en: 'I work inside the customer’s team to build, run and modernise the platforms their integrations depend on.',
		sv: 'Jag arbetar i kundens team och bygger, driver och moderniserar plattformarna som deras integrationer vilar på.'
	}
} satisfies Record<string, string | Text>;

export const facts: { value: Text; label: Text }[] = [
	{
		value: { en: 'Hundreds of integrations', sv: 'Hundratals integrationer' },
		label: {
			en: 'On the platform I help run and support today, and I have built many myself',
			sv: 'På plattformen jag är med och driver och supportar i dag, och jag har byggt många själv'
		}
	},
	{
		value: { en: '5 platform migrations', sv: '5 plattformsmigreringar' },
		label: {
			en: 'Led or co-led, including MuleSoft to Apache Camel and Docker Swarm to Kubernetes',
			sv: 'Lett själv eller med andra, till exempel MuleSoft till Camel och Docker Swarm till Kubernetes'
		}
	},
	{
		value: { en: 'Product owner', sv: 'Produktägare' },
		label: {
			en: 'Central logging platform for Europe and China, with a team in Sweden and India',
			sv: 'Central loggplattform för Europa och Kina, med team i Sverige och Indien'
		}
	},
	{
		value: { en: '8 years leading people', sv: '8 år som ledare' },
		label: {
			en: 'Daily operations, staffing and recruitment in retail, before engineering',
			sv: 'Daglig drift, personal och rekrytering inom detaljhandeln, före teknikkarriären'
		}
	}
];

export type Area = 'integration' | 'platform' | 'code' | 'leadership' | 'ai';

/** `roll` ends the rolling sentence on the first screen. */
export const areas: { id: Area; name: Text; roll: Text; summary: Text }[] = [
	{
		id: 'integration',
		name: { en: 'Integration', sv: 'Integration' },
		roll: { en: 'integration and API gateways', sv: 'integration och API-gateways' },
		summary: {
			en: 'APIs, messaging and the architecture that connects systems.',
			sv: 'API:er, meddelandehantering och arkitekturen som binder ihop system.'
		}
	},
	{
		id: 'platform',
		name: { en: 'Platform', sv: 'Plattform' },
		roll: { en: 'Kubernetes platforms', sv: 'Kubernetesplattformar' },
		summary: {
			en: 'Kubernetes platforms with automation and self-service.',
			sv: 'Kubernetesplattformar med automation och självservice.'
		}
	},
	{
		id: 'code',
		name: { en: 'Code & data', sv: 'Kod & data' },
		roll: { en: 'code and data', sv: 'kod och data' },
		summary: {
			en: 'The languages and data stores behind the integrations.',
			sv: 'Språken och datalagren bakom integrationerna.'
		}
	},
	{
		id: 'leadership',
		name: { en: 'Leadership', sv: 'Ledarskap' },
		roll: { en: 'technical leadership', sv: 'teknisk ledning' },
		summary: {
			en: 'People, product and technical direction.',
			sv: 'Människor, produkt och teknisk riktning.'
		}
	},
	{
		id: 'ai',
		name: { en: 'AI', sv: 'AI' },
		roll: { en: 'safe, cost-effective AI', sv: 'säker, kostnadseffektiv AI' },
		summary: {
			en: 'Next: AI in production workflows, safe and cost-effective.',
			sv: 'Nästa steg: AI i produktionsflöden, säkert och kostnadseffektivt.'
		}
	}
];

export const skills = [
	{ id: 'api', area: 'integration', name: { en: 'API design & strategy', sv: 'API-design & strategi' } },
	{ id: 'gateway', area: 'integration', name: { en: 'API gateways', sv: 'API-gateways' } },
	{ id: 'mulesoft', area: 'integration', name: { en: 'MuleSoft', sv: 'MuleSoft' } },
	{ id: 'camel', area: 'integration', name: { en: 'Apache Camel', sv: 'Apache Camel' } },
	{ id: 'messaging', area: 'integration', name: { en: 'ActiveMQ / AMQ Broker', sv: 'ActiveMQ / AMQ Broker' } },
	{ id: 'security', area: 'integration', name: { en: 'TLS, mTLS & certificates', sv: 'TLS, mTLS & certifikat' } },
	{ id: 'kubernetes', area: 'platform', name: { en: 'Kubernetes', sv: 'Kubernetes' } },
	{ id: 'openshift', area: 'platform', name: { en: 'OpenShift', sv: 'OpenShift' } },
	{ id: 'cicd', area: 'platform', name: { en: 'CI/CD', sv: 'CI/CD' } },
	{ id: 'gitops', area: 'platform', name: { en: 'GitOps', sv: 'GitOps' } },
	{ id: 'linux', area: 'platform', name: { en: 'Linux / Unix', sv: 'Linux / Unix' } },
	{ id: 'ansible', area: 'platform', name: { en: 'Ansible', sv: 'Ansible' } },
	{ id: 'elastic', area: 'platform', name: { en: 'Elastic Stack', sv: 'Elastic Stack' } },
	{ id: 'java', area: 'code', name: { en: 'Java', sv: 'Java' } },
	{ id: 'go', area: 'code', name: { en: 'Go', sv: 'Go' } },
	{ id: 'sql', area: 'code', name: { en: 'SQL & data platforms', sv: 'SQL & dataplattformar' } },
	{ id: 'python', area: 'code', name: { en: 'Python', sv: 'Python' } },
	{ id: 'people', area: 'leadership', name: { en: 'Leading teams', sv: 'Leda team' } },
	{ id: 'architecture', area: 'leadership', name: { en: 'Technical lead & architecture', sv: 'Teknisk ledning & arkitektur' } },
	{ id: 'product', area: 'leadership', name: { en: 'Product ownership', sv: 'Produktägarskap' } }
] as const satisfies { id: string; area: Area; name: Text }[];

export type SkillId = (typeof skills)[number]['id'];

export type Entry = {
	id: string;
	kind: 'assignment' | 'background';
	org: Text;
	role: Text;
	/** YYYY-MM, inclusive. No end = ongoing. */
	start: string;
	end?: string;
	/** The end date is an estimate. */
	approx?: boolean;
	summary: Text;
	points: Record<Lang, string[]>;
	skills: SkillId[];
	tech: string[];
};

export const entries: Entry[] = [
	{
		id: 'public',
		kind: 'assignment',
		org: { en: 'Large public-sector organisation', sv: 'Stor offentlig aktör' },
		role: { en: 'Platform engineer & software architect', sv: 'Plattformsingenjör & mjukvaruarkitekt' },
		start: '2022-05',
		summary: {
			en: 'Part of the Integration Competency Center that runs the organisation’s integration platform, and the expert its API developers turn to.',
			sv: 'Del av det Integration Competency Center som driver organisationens integrationsplattform, och expertstöd till API-utvecklarna.'
		},
		points: {
			en: [
				'Help run and support hundreds of integrations on the platform.',
				'Co-responsible for moving MuleSoft Runtime Fabric to OpenShift.',
				'Responsible, with the team, for migrating ActiveMQ Classic to AMQ Broker on OpenShift.',
				'Responsible, with the team, for replacing MuleSoft Anypoint with Apache Camel on Quarkus, an open source API gateway and in-house products.',
				'Own the build, test and release pipelines, and the platform’s lifecycle: upgrades, patching and monitoring.',
				'Manage services on Linux servers with Ansible.'
			],
			sv: [
				'Är med och driver och supportar hundratals integrationer på plattformen.',
				'Delansvarig för migreringen från MuleSoft Runtime Fabric till OpenShift.',
				'Ansvarig, tillsammans med teamet, för migreringen från ActiveMQ Classic till AMQ Broker på OpenShift.',
				'Ansvarig, tillsammans med teamet, för att ersätta MuleSoft Anypoint med Apache Camel på Quarkus, en open source-baserad API-gateway och interna produkter.',
				'Ansvar för bygg-, test- och releasepipelines samt plattformens livscykel: uppgraderingar, patchning och övervakning.',
				'Hanterar tjänster på Linuxservrar med Ansible.'
			]
		},
		skills: ['api', 'gateway', 'mulesoft', 'camel', 'messaging', 'security', 'kubernetes', 'openshift', 'cicd', 'gitops', 'linux', 'ansible', 'elastic', 'java', 'architecture'],
		tech: ['OpenShift', 'Kubernetes', 'Apache Camel', 'Quarkus', 'Mule 4', 'Anypoint Platform', 'Flex Gateway', 'AMQ Broker', 'Argo CD', 'Kustomize', 'Tekton', 'Jenkins', 'Ansible', 'Elastic Stack', 'RHEL', 'Java', 'Rust', 'mTLS', 'SHS', 'iipax']
	},
	{
		id: 'logging',
		kind: 'assignment',
		org: { en: 'Global truck manufacturer', sv: 'Global lastbilstillverkare' },
		role: { en: 'Product Owner, log management', sv: 'Produktägare, logghantering' },
		start: '2025-03',
		end: '2026-04',
		summary: {
			en: 'Owned strategy, roadmap and delivery of the central Elastic Stack platform for Europe and China.',
			sv: 'Ansvarade för strategi, roadmap och leverans av den centrala Elastic Stack-plattformen för Europa och Kina.'
		},
		points: {
			en: [
				'Led a distributed team in Sweden and India: planning, priorities and delivery.',
				'Drove the migration from on-premises to a cloud platform on Kubernetes.',
				'Ran security initiatives and proofs of concept, and spread observability know-how across the organisation.'
			],
			sv: [
				'Ledde ett distribuerat team i Sverige och Indien: planering, prioritering och leverans.',
				'Drev migreringen från on-prem till en molnbaserad plattform på Kubernetes.',
				'Ansvarade för säkerhetsinitiativ och PoC:er samt spred kunskap om observability i organisationen.'
			]
		},
		skills: ['kubernetes', 'elastic', 'people', 'product'],
		tech: ['Elasticsearch', 'Kubernetes']
	},
	{
		id: 'k3s',
		kind: 'assignment',
		org: { en: 'National public-sector organisation', sv: 'Nationell organisation i offentlig sektor' },
		role: { en: 'Platform engineer', sv: 'Plattformsingenjör' },
		start: '2023-04',
		summary: {
			en: 'Set up a K3s-based Kubernetes platform and have run it since day one.',
			sv: 'Etablerade en K3s-baserad Kubernetesplattform och har ansvarat för driften sedan start.'
		},
		points: {
			en: [
				'Installed test and production environments.',
				'Migrated the existing applications from Docker Swarm to K3s.',
				'Responsible for operations and upgrades.',
				'Manage services on Linux servers with Ansible.'
			],
			sv: [
				'Installerade test- och produktionsmiljöer.',
				'Migrerade befintliga applikationer från Docker Swarm till K3s.',
				'Ansvarar för drift och uppgraderingar.',
				'Hanterar tjänster på Linuxservrar med Ansible.'
			]
		},
		skills: ['kubernetes', 'cicd', 'gitops', 'linux', 'ansible'],
		tech: ['K3s', 'Kubernetes', 'Linux', 'Ansible', 'Traefik', 'Jenkins', 'Sonatype Nexus', 'GitOps']
	},
	{
		id: 'retailtech',
		kind: 'assignment',
		org: { en: 'International shop-fitting company', sv: 'Internationellt butiksinredningsföretag' },
		role: { en: 'Integration architect & developer', sv: 'Integrationsarkitekt & utvecklare' },
		start: '2022-03',
		end: '2023-12',
		summary: {
			en: 'Designed and delivered a new API-led integration strategy, from architecture to running code.',
			sv: 'Utformade och genomförde en ny API-ledd integrationsstrategi, från arkitektur till kod i drift.'
		},
		points: {
			en: [
				'Main responsibility for designing scalable integrations between the company’s systems.',
				'Built and tested Mule 4 applications.',
				'Maintained and improved the Anypoint platform and its shared components.'
			],
			sv: [
				'Huvudansvar för design av skalbara integrationer mellan företagets system.',
				'Utvecklade och testade Mule 4-applikationer.',
				'Underhöll och förbättrade Anypoint-plattformen och dess gemensamma komponenter.'
			]
		},
		skills: ['api', 'mulesoft', 'security', 'cicd', 'java', 'go', 'sql', 'architecture'],
		tech: ['Mule 4', 'CloudHub', 'RAML', 'Java', 'Go', 'SQL Server', 'Docker', 'Bitbucket Pipelines', 'X.509']
	},
	{
		id: 'energy',
		kind: 'assignment',
		org: { en: 'Global energy technology company', sv: 'Globalt energiteknikföretag' },
		role: { en: 'Technical lead, API maturity', sv: 'Teknisk ledare, API-mognad' },
		start: '2021-09',
		end: '2022-03',
		approx: true,
		summary: {
			en: 'Led the API-led connectivity proof of concept in a move towards a data-centric way of working.',
			sv: 'Ledde en PoC för API-ledd integration som del av ett mer datacentrerat arbetssätt.'
		},
		points: {
			en: [
				'Assessed the technical landscape and deployment processes.',
				'Designed reusable APIs around clear business domains.',
				'Mapped data between SAP, Salesforce and other critical systems to a canonical model.'
			],
			sv: [
				'Utvärderade det tekniska landskapet och driftsättningsprocesserna.',
				'Designade återanvändbara API:er kring tydliga verksamhetsdomäner.',
				'Kartlade data mellan SAP, Salesforce och andra kritiska system mot en kanonisk modell.'
			]
		},
		skills: ['api', 'sql', 'architecture'],
		tech: ['API Management', 'OpenAPI', 'Snowflake', 'SAP', 'Salesforce', 'Postman']
	},
	{
		id: 'health',
		kind: 'assignment',
		org: { en: 'National public-sector organisation', sv: 'Nationell organisation i offentlig sektor' },
		role: { en: 'Integration developer', sv: 'Integrationsutvecklare' },
		start: '2021-09',
		end: '2022-04',
		summary: {
			en: 'Extended and modernised the applications that collect waiting-time data from Swedish healthcare.',
			sv: 'Byggde ut och moderniserade applikationerna som samlar in väntetidsdata från svensk sjukvård.'
		},
		points: {
			en: ['Implemented new requirements in existing applications.', 'Built new integrations and applications.'],
			sv: ['Implementerade nya krav i befintliga applikationer.', 'Byggde nya integrationer och applikationer.']
		},
		skills: ['camel', 'java', 'python', 'sql', 'linux'],
		tech: ['Java 11', 'Apache Camel', 'PostgreSQL', 'Python', 'XML/XSLT', 'SoapUI']
	},
	{
		id: 'telecom',
		kind: 'assignment',
		org: { en: 'Global telecom company', sv: 'Globalt telekomföretag' },
		role: { en: 'Scrum Master & 5G developer', sv: 'Scrum Master & 5G-utvecklare' },
		start: '2020-06',
		end: '2021-09',
		summary: {
			en: 'Agile lead for a multinational, cross-functional team, and developer on a large test product for 5G hardware.',
			sv: 'Agil ledare för ett multinationellt, tvärfunktionellt team och utvecklare av en stor testprodukt för 5G-hårdvara.'
		},
		points: {
			en: ['Led the team’s agile work as Scrum Master.', 'Developed new key features for the test product.'],
			sv: ['Ledde teamets agila arbete som Scrum Master.', 'Utvecklade nya nyckelfunktioner i testprodukten.']
		},
		skills: ['java', 'go', 'linux', 'people'],
		tech: ['Go', 'Java', 'C', 'Unix', 'Jira', 'Scrum']
	},
	{
		id: 'redpill',
		kind: 'background',
		org: { en: 'Redpill Linpro', sv: 'Redpill Linpro' },
		role: { en: 'Consultant', sv: 'Konsult' },
		start: '2021-09',
		summary: {
			en: 'Consultant in integration and platform engineering, based in Karlstad. The assignments above since September 2021 were delivered here.',
			sv: 'Konsult inom integration och plattform med bas i Karlstad. Uppdragen ovan sedan september 2021 har utförts här.'
		},
		points: { en: [], sv: [] },
		skills: [],
		tech: []
	},
	{
		id: 'tietoevry',
		kind: 'background',
		org: { en: 'TietoEvry', sv: 'TietoEvry' },
		role: { en: 'Software developer & agile leader', sv: 'Mjukvaruutvecklare & agil ledare' },
		start: '2020-06',
		end: '2021-09',
		summary: {
			en: 'Consultant, on assignment in telecom.',
			sv: 'Konsult, med uppdrag inom telekom.'
		},
		points: { en: [], sv: [] },
		skills: [],
		tech: []
	},
	{
		id: 'thermia',
		kind: 'background',
		org: { en: 'Thermia / Danfoss', sv: 'Thermia / Danfoss' },
		role: { en: 'Software developer', sv: 'Mjukvaruutvecklare' },
		start: '2019-06',
		end: '2019-09',
		summary: {
			en: 'Developed an internal test system for heat pumps, including a prototype for controlling and running the tests.',
			sv: 'Tog fram ett internt testsystem för värmepumpar, med en prototyp för styrning och körning av tester.'
		},
		points: { en: [], sv: [] },
		skills: [],
		tech: []
	},
	{
		id: 'university',
		kind: 'background',
		org: { en: 'Karlstad University', sv: 'Karlstads universitet' },
		role: { en: 'Computer engineering, 180 credits', sv: 'Datateknik, 180 högskolepoäng' },
		start: '2017-09',
		end: '2020-06',
		summary: {
			en: 'Programming, operating systems, data communication and databases. The thesis was a platform for continuous integration.',
			sv: 'Programmering, operativsystem, datakommunikation och databasteknik. Examensarbetet var en plattform för kontinuerlig integration.'
		},
		points: { en: [], sv: [] },
		skills: [],
		tech: []
	},
	{
		id: 'jula',
		kind: 'background',
		org: { en: 'Jula', sv: 'Jula' },
		role: { en: 'Team lead & store establishment', sv: 'Gruppledare & etableringsansvarig' },
		start: '2009-05',
		end: '2017-09',
		summary: {
			en: 'Operational leader in retail, responsible for daily operations, staff and recruitment.',
			sv: 'Operativ ledare inom detaljhandeln med ansvar för daglig drift, personal och rekrytering.'
		},
		points: {
			en: [
				'Two years in the group that builds new stores and rebuilds older ones.',
				'Responsible for the store’s internal register system and intranet.',
				'Completed leadership training in 2016.'
			],
			sv: [
				'Två år i gruppen som bygger nya varuhus och bygger om äldre.',
				'Ansvarade för varuhusets interna registersystem och intranät.',
				'Genomförde ledarskapsutbildning 2016.'
			]
		},
		skills: ['people'],
		tech: []
	}
];

export const extras: { title: Text; body: Text }[] = [
	{
		title: { en: 'Community', sv: 'Community' },
		body: { en: 'Cloud native organizer since 2024, as a volunteer.', sv: 'Cloud native-organisatör sedan 2024, ideellt.' }
	},
	{
		title: { en: 'Languages', sv: 'Språk' },
		body: { en: 'Swedish (native) and English (fluent, spoken and written).', sv: 'Svenska (modersmål) och engelska (flytande i tal och skrift).' }
	},
	{
		title: { en: 'What drives me', sv: 'Det som driver mig' },
		body: {
			en: 'Product and platform organisations where automation and self-service keep environments cost-effective.',
			sv: 'Produkt- och plattformsorganisationer där automation och självservice ger kostnadseffektiva miljöer.'
		}
	}
];

export const ui = {
	rollLead: { en: 'I work inside your team on', sv: 'Jag arbetar i ert team med' },
	now: { en: 'Now', sv: 'Nu' },
	next: { en: 'Next', sv: 'Nästa' },
	email: { en: 'Email me', sv: 'Mejla mig' },
	pdf: { en: 'Save as PDF', sv: 'Spara som PDF' },
	skills: { en: 'What I do', sv: 'Det här gör jag' },
	chips: { en: 'Select a skill to see where I used it. It also lights up in the timeline.', sv: 'Välj en kompetens för att se var jag använt den. Den markeras också i tidslinjen.' },
	mapHint: { en: 'Select a skill to see where I used it', sv: 'Välj en kompetens för att se var jag använt den' },
	latest: { en: 'most recently', sv: 'senast' },
	pause: { en: 'Pause motion', sv: 'Pausa rörelse' },
	play: { en: 'Play motion', sv: 'Spela rörelse' },
	systems: { en: 'Systems and standards I have worked with', sv: 'System och standarder jag har arbetat med' },
	partHint: { en: 'Select a part of the diagram to see what it does and what I did with it.', sv: 'Välj en del i diagrammet för att se vad den gör och vad jag gjort med den.' },
	partHintAi: { en: 'Select a part of the diagram to see what it does and how I approach it.', sv: 'Välj en del i diagrammet för att se vad den gör och hur jag tänker kring den.' },
	partWhat: { en: 'What it does', sv: 'Vad den gör' },
	partMove: { en: 'The move', sv: 'Flytten' },
	partDid: { en: 'What I did', sv: 'Vad jag gjort' },
	partIdea: { en: 'How I approach it', sv: 'Så tänker jag' },
	partWhy: { en: 'Why it was chosen', sv: 'Varför den valdes' },
	partIn: { en: 'In', sv: 'In' },
	partOut: { en: 'Out', sv: 'Ut' },
	partStack: { en: 'Stack', sv: 'Teknik' },
	partWhere: { en: 'Where', sv: 'Var' },
	andMore: { en: 'and many more', sv: 'och många fler' },
	connected: { en: 'Systems', sv: 'System' },
	clear: { en: 'Clear selection', sv: 'Rensa val' },
	timeline: { en: 'Timeline', sv: 'Tidslinje' },
	timelineIntro: {
		en: 'Select a row for what I did and the technology behind it.',
		sv: 'Välj en rad för att se vad jag gjorde och vilken teknik som användes.'
	},
	assignments: { en: 'Assignments', sv: 'Uppdrag' },
	background: { en: 'Employment & education', sv: 'Anställningar & utbildning' },
	rangeLabel: { en: 'Time range', sv: 'Tidsperiod' },
	rangeTech: { en: 'Since 2019', sv: 'Sedan 2019' },
	rangeAll: { en: 'Since 2009', sv: 'Sedan 2009' },
	highlighting: { en: 'Highlighting', sv: 'Markerar' },
	ongoing: { en: 'now', sv: 'nu' },
	more: { en: 'More about me', sv: 'Mer om mig' },
	contact: { en: 'Let’s talk', sv: 'Hör av dig' },
	switchLang: { en: 'Svenska', sv: 'English' },
	portrait: { en: 'Portrait of Leo Jordansson', sv: 'Porträtt av Leo Jordansson' },
	skip: { en: 'Skip to content', sv: 'Hoppa till innehållet' }
} satisfies Record<string, Text>;
