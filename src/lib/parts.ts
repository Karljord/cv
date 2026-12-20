import type { Entry, Text } from './cv.ts';

/**
 * The parts behind the diagrams. Nodes in panels.ts point here with `part`.
 * `why` is optional: add the reason it was chosen and it shows up in the view.
 */
export type Part = { title: Text | string; what: Text; did: Text; why?: Text; stack: string[]; entries: Entry['id'][] };

export const parts = {
	// Integration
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
	},

	// Platform
	pipeline: {
		title: 'Tekton / Jenkins',
		what: { en: 'Builds, tests and packages every change the same way, whoever made it.', sv: 'Bygger, testar och paketerar varje ändring på samma sätt, oavsett vem som gjort den.' },
		did: { en: 'Own the build, test and release pipelines for the organisation’s integration platform, and use Jenkins on the K3s platform.', sv: 'Ansvarar för bygg-, test- och releasepipelines för organisationens integrationsplattform och använder Jenkins på K3s-plattformen.' },
		stack: ['Tekton', 'Jenkins', 'Maven', 'Bitbucket Pipelines'],
		entries: ['public', 'k3s', 'retailtech']
	},
	nexus: {
		title: 'Sonatype Nexus',
		what: { en: 'Stores the built artefacts, so what was tested is exactly what gets deployed.', sv: 'Lagrar de byggda artefakterna, så att det som testats är exakt det som driftsätts.' },
		did: { en: 'Part of the K3s platform I set up and run.', sv: 'En del av K3s-plattformen som jag satt upp och driver.' },
		stack: ['Sonatype Nexus', 'Jenkins', 'K3s'],
		entries: ['k3s']
	},
	argo: {
		title: 'Argo CD',
		what: { en: 'GitOps: Git describes how the environment should look, and the cluster is kept in line with it. Every change can be traced and rolled back.', sv: 'GitOps: Git beskriver hur miljön ska se ut och klustret hålls i linje med det. Varje ändring går att spåra och rulla tillbaka.' },
		did: { en: 'Use Argo CD and Kustomize to deliver the organisation’s integration platform on OpenShift.', sv: 'Använder Argo CD och Kustomize för att leverera organisationens integrationsplattform på OpenShift.' },
		stack: ['Argo CD', 'Kustomize', 'Git', 'OpenShift'],
		entries: ['public']
	},
	cluster: {
		title: 'OpenShift / K3s',
		what: { en: 'Two sizes of Kubernetes: OpenShift for a large shared platform, K3s where a light footprint matters more.', sv: 'Två storlekar av Kubernetes: OpenShift för en stor gemensam plattform, K3s där ett litet avtryck är viktigare.' },
		did: { en: 'Installed a K3s platform for test and production and have run it since day one. Co-responsible for moving MuleSoft Runtime Fabric to OpenShift.', sv: 'Installerade en K3s-plattform för test och produktion och har drivit den sedan start. Delansvarig för migreringen från MuleSoft Runtime Fabric till OpenShift.' },
		stack: ['OpenShift', 'K3s', 'Traefik', 'Kustomize'],
		entries: ['public', 'k3s']
	},
	ansible: {
		title: 'Ansible → Linux',
		what: { en: 'Describes servers and services as code, so setup and patching can be repeated instead of done by hand.', sv: 'Beskriver servrar och tjänster som kod, så att installation och patchning kan upprepas i stället för att göras för hand.' },
		did: { en: 'Manage services on Linux servers with Ansible in two public-sector assignments.', sv: 'Hanterar tjänster på Linuxservrar med Ansible i två uppdrag inom offentlig sektor.' },
		stack: ['Ansible', 'RHEL', 'Linux'],
		entries: ['public', 'k3s']
	},
	elastic: {
		title: 'Elastic Stack',
		what: { en: 'Collects logs from every system in one searchable place. The first stop when something goes wrong.', sv: 'Samlar loggar från alla system på ett sökbart ställe. Första anhalten när något går fel.' },
		did: { en: 'Product owner for a central Elastic Stack platform covering Europe and China, and a hands-on user of it in platform operations.', sv: 'Produktägare för en central Elastic Stack-plattform för Europa och Kina, och praktisk användare av den i plattformsdrift.' },
		stack: ['Elasticsearch', 'Logstash', 'Kibana', 'Kubernetes'],
		entries: ['logging', 'public']
	},

	// Migration
	toCamel: {
		title: 'MuleSoft Anypoint → Camel Quarkus',
		what: { en: 'From a licensed integration suite to open source: Camel on Quarkus, an open source API gateway and in-house products.', sv: 'Från en licensierad integrationssvit till öppen källkod: Camel på Quarkus, en open source-baserad API-gateway och interna produkter.' },
		did: { en: 'Responsible for the migration together with the team, on a platform with hundreds of integrations.', sv: 'Ansvarig för migreringen tillsammans med teamet, på en plattform med hundratals integrationer.' },
		stack: ['Mule 4', 'Apache Camel', 'Quarkus', 'Java'],
		entries: ['public']
	},
	toOpenshift: {
		title: 'Runtime Fabric → OpenShift',
		what: { en: 'From MuleSoft’s own runtime appliance to the OpenShift platform.', sv: 'Från MuleSofts egen körmiljö till OpenShift-plattformen.' },
		did: { en: 'Took part in and was co-responsible for the migration.', sv: 'Var delaktig i och delansvarig för migreringen.' },
		stack: ['Runtime Fabric', 'OpenShift', 'Mule 4'],
		entries: ['public']
	},
	toAmq: {
		title: 'ActiveMQ Classic → AMQ Broker',
		what: { en: 'From the classic broker to its successor on OpenShift. Messaging is shared by many systems, so a move like this has to be planned with all of them in mind.', sv: 'Från den klassiska brokern till efterföljaren på OpenShift. Meddelandehanteringen delas av många system, så en sådan flytt måste planeras med alla i åtanke.' },
		did: { en: 'Responsible for the migration together with the team.', sv: 'Ansvarig för migreringen tillsammans med teamet.' },
		stack: ['ActiveMQ', 'AMQ Broker', 'OpenShift'],
		entries: ['public']
	},
	toK3s: {
		title: 'Docker Swarm → K3s',
		what: { en: 'From Docker Swarm to lightweight Kubernetes, with GitOps and separate test and production environments.', sv: 'Från Docker Swarm till lättviktig Kubernetes, med GitOps och separata miljöer för test och produktion.' },
		did: { en: 'Installed the new environments, moved the existing applications and have run the platform since.', sv: 'Installerade de nya miljöerna, flyttade befintliga applikationer och har drivit plattformen sedan dess.' },
		stack: ['Docker Swarm', 'K3s', 'Traefik', 'Jenkins', 'Nexus'],
		entries: ['k3s']
	},
	toCloud: {
		title: { en: 'On-prem logging → cloud', sv: 'Loggning on-prem → moln' },
		what: { en: 'From a traditional on-premises installation to a cloud platform on Kubernetes, with a focus on scalability, automation and high availability.', sv: 'Från en traditionell on-prem-installation till en molnbaserad plattform på Kubernetes, med fokus på skalbarhet, automatisering och hög tillgänglighet.' },
		did: { en: 'Drove the migration as product owner, with a team in Sweden and India.', sv: 'Drev migreringen som produktägare, med ett team i Sverige och Indien.' },
		stack: ['Elastic Stack', 'Kubernetes'],
		entries: ['logging']
	},

	// Code & data
	java: {
		title: 'Java',
		what: { en: 'The main language behind Camel, Mule and most enterprise integration.', sv: 'Huvudspråket bakom Camel, Mule och det mesta inom företagsintegration.' },
		did: { en: 'Built and modernised Java applications for healthcare data and a 5G test product, and worked with it alongside Mule 4 and Camel.', sv: 'Har byggt och moderniserat Java-applikationer för vårddata och en testprodukt för 5G, och arbetat med det tillsammans med Mule 4 och Camel.' },
		stack: ['Java', 'Quarkus', 'Apache Camel', 'Maven'],
		entries: ['public', 'retailtech', 'health', 'telecom']
	},
	go: {
		title: 'Go',
		what: { en: 'Small, fast services and tools that are easy to ship in a container.', sv: 'Små, snabba tjänster och verktyg som är lätta att leverera i en container.' },
		did: { en: 'Used Go in development of a 5G test product and in integration work for a shop-fitting company.', sv: 'Använde Go i utvecklingen av en testprodukt för 5G och i integrationsarbete för ett butiksinredningsföretag.' },
		stack: ['Go', 'Docker'],
		entries: ['retailtech', 'telecom']
	},
	python: {
		title: 'Python',
		what: { en: 'Scripts and data processing where speed of development matters most.', sv: 'Skript och databearbetning där utvecklingstakten är viktigast.' },
		did: { en: 'Used it in the applications that collect waiting-time data from Swedish healthcare.', sv: 'Använde det i applikationerna som samlar in väntetidsdata från svensk sjukvård.' },
		stack: ['Python', 'PostgreSQL'],
		entries: ['health']
	},
	databases: {
		title: 'PostgreSQL, SQL Server',
		what: { en: 'Relational databases, the store behind most applications and business systems.', sv: 'Relationsdatabaser, lagringen bakom de flesta applikationer och affärssystem.' },
		did: { en: 'Worked with PostgreSQL in the applications for healthcare waiting times, and with SQL Server in integrations for an international shop-fitting company.', sv: 'Arbetade med PostgreSQL i applikationerna för väntetider i vården och med SQL Server i integrationer för ett internationellt butiksinredningsföretag.' },
		stack: ['PostgreSQL', 'SQL Server', 'SQL', 'Java', 'Mule 4'],
		entries: ['health', 'retailtech']
	},
	snowflake: {
		title: 'Snowflake',
		what: { en: 'Cloud data platform where data from many systems is brought together for analysis.', sv: 'Molnbaserad dataplattform där data från många system samlas för analys.' },
		did: { en: 'Part of the landscape when I led a proof of concept towards a data-centric way of working.', sv: 'En del av landskapet när jag ledde en PoC mot ett mer datacentrerat arbetssätt.' },
		stack: ['Snowflake', 'OpenAPI'],
		entries: ['energy']
	},

	// Leadership
	roadmap: {
		title: 'Roadmap',
		what: { en: 'One prioritised plan that the business, developers and security can all read and question.', sv: 'En prioriterad plan som verksamhet, utvecklare och säkerhet kan läsa och ifrågasätta.' },
		did: { en: 'Owned strategy, roadmap and delivery for a central logging platform in Europe and China.', sv: 'Ansvarade för strategi, roadmap och leverans av en central loggplattform i Europa och Kina.' },
		stack: [],
		entries: ['logging']
	},
	teams: {
		title: { en: 'One team, two countries', sv: 'Ett team, två länder' },
		what: { en: 'Planning, priorities and delivery for people who rarely share a room.', sv: 'Planering, prioritering och leverans för människor som sällan delar rum.' },
		did: { en: 'Led a distributed team in Sweden and India, and before that was Scrum Master for a multinational team in telecom.', sv: 'Ledde ett distribuerat team i Sverige och Indien, och var dessförinnan Scrum Master för ett multinationellt team inom telekom.' },
		stack: [],
		entries: ['logging', 'telecom']
	},

	// AI: an approach rather than past work, so `did` is shown as "How I approach it".
	aiGateway: {
		title: 'AI gateway',
		what: { en: 'One controlled way to every AI model: who may call it, what data may be sent and how much it may cost.', sv: 'En kontrollerad väg till alla AI-modeller: vem som får anropa, vilka data som får skickas och hur mycket det får kosta.' },
		did: { en: 'Use the pattern that already works for APIs. Put access, limits and traffic rules in one place instead of in every application.', sv: 'Använd mönstret som redan fungerar för API:er. Lägg åtkomst, gränser och trafikregler på ett ställe i stället för i varje applikation.' },
		stack: [],
		entries: []
	},
	aiModel: {
		title: { en: 'AI model', sv: 'AI-modell' },
		what: { en: 'Handles one well-defined step in the workflow, such as sorting, summarising or suggesting.', sv: 'Sköter ett väldefinierat steg i flödet, till exempel att sortera, sammanfatta eller föreslå.' },
		did: { en: 'Choose the simplest model that solves the task, weigh quality against cost and where the data is processed, and keep it easy to replace.', sv: 'Välj den enklaste modellen som löser uppgiften, väg kvalitet mot kostnad och var data behandlas, och se till att den är lätt att byta ut.' },
		stack: [],
		entries: []
	},
	aiCost: {
		title: { en: 'Cost & logs', sv: 'Kostnad & loggar' },
		what: { en: 'Shows what each workflow uses, what it costs and where it goes wrong.', sv: 'Visar vad varje flöde använder, vad det kostar och var det går fel.' },
		did: { en: 'Treat AI like any other service in production: logs, limits and alerts from the first day.', sv: 'Behandla AI som vilken annan tjänst som helst i produktion: loggar, gränser och larm från första dagen.' },
		stack: [],
		entries: []
	},
	aiReview: {
		title: { en: 'Review', sv: 'Granskning' },
		what: { en: 'Checks the result before it changes anything that matters.', sv: 'Kontrollerar resultatet innan det ändrar något viktigt.' },
		did: { en: 'Let AI suggest, and let tests or people approve. Automate more only as the results earn it.', sv: 'Låt AI föreslå, och låt tester eller människor godkänna. Automatisera mer först när resultaten håller för det.' },
		stack: [],
		entries: []
	}
} satisfies Record<string, Part>;

export type PartId = keyof typeof parts;
