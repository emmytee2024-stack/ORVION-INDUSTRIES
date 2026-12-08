import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Boxes, Braces, Check, Code2, Database, Factory, Layers3, ScanLine, ShieldCheck, Workflow } from 'lucide-react';
import { Link } from 'react-router-dom';
import Brand from './Brand';
import DashboardMockup from './DashboardMockup';
import Reveal from './Reveal';
import { EXTERNAL_LINKS, ROUTES } from '../config/siteLinks';

const workflows = [
  'Engineering',
  'Planning',
  'Purchasing',
  'Sales',
  'Production',
  'Shop Floor',
  'Quality',
  'Shipping',
  'Invoicing',
  'Accounting',
];

const suiteItems = [
  {
    code: 'ERP',
    name: 'Inventory & Costing',
    detail: 'Manage orders, inventory movements, purchasing and actual production costs.',
    icon: Boxes,
    links: ['1. Quotes and RFQ pricing', '2. Sales orders', '3. Purchasing and receipts', '4. Inventory and locations', '5. Job costing', '6. Invoicing and accounting synchronization', '7. Accrual accounting'],
  },
  {
    code: 'MRP',
    name: 'Planning',
    detail: 'Coordinate materials, production capacity, resource requirements and schedules.',
    icon: Layers3,
    links: ['Demand planning', 'Bills of materials', 'Capacity'],
  },
  {
    code: 'MES',
    name: 'Execution',
    detail: 'Manage production jobs, operators, work centres and shop-floor activities.',
    icon: Factory,
    links: ['Digital travelers', 'Work orders', 'Labor capture'],
  },
  {
    code: 'QMS',
    name: 'Quality',
    detail: 'Monitor inspections, compliance, product traceability and quality records.',
    icon: ShieldCheck,
    links: ['Inspections', 'Corrective actions', 'Serial genealogy'],
  },
  {
    code: 'CMMS',
    name: 'Maintenance',
    detail: 'Organize preventive maintenance, equipment servicing and corrective maintenance activities.',
    icon: Workflow,
    links: ['Preventive plans', 'Service history', 'Corrective work'],
  },
];

const integrationGroups = [
  { title: 'CAD and Engineering', items: ['Onshape', 'SolidWorks'], mode: 'API / native data exchange' },
  { title: 'AI and Productivity', items: ['Claude', 'ChatGPT', 'Cursor', 'Perplexity'], mode: 'MCP tool integration' },
  { title: 'Project Management', items: ['Linear', 'Jira'], mode: 'Webhook / API' },
  { title: 'Accounting and Finance', items: ['Xero', 'QuickBooks', 'Sage Intacct'], mode: 'API synchronization' },
  { title: 'Payments', items: ['Stripe', 'Ramp'], mode: 'Webhook / API' },
  { title: 'Inventory and Hardware', items: ['Zebra', 'Brother', 'Epson', 'Dymo'], mode: 'Device / label integration' },
  { title: 'Communication and Automation', items: ['Slack', 'Paperless Parts', 'Resend', 'Okta', 'Microsoft Entra'], mode: 'Webhook / identity' },
];

const socialLinks = [
  { label: 'LinkedIn', href: EXTERNAL_LINKS.social.linkedin, Icon: LinkedinBrandIcon },
  { label: 'GitHub', href: EXTERNAL_LINKS.social.github, Icon: GithubBrandIcon },
];

function LinkedinBrandIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z" />
    </svg>
  );
}

function GithubBrandIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function QuoteMarkIcon({ size = 23 }) {
  return (
    <svg width={size} height={size * 0.7826} viewBox="0 0 46 36" fill="currentColor" aria-hidden="true">
      <path d="M0 36V22C0 10 6 2 18 0l2 5c-7 2-10 7-10 12h10v19Z" />
      <path d="M26 36V22c0-12 6-20 18-22l2 5c-7 2-10 7-10 12h10v19Z" />
    </svg>
  );
}

function BuildingIcon({ size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
      <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
      <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
      <path d="M10 6h4M10 10h4M10 14h4M10 18h4" />
    </svg>
  );
}

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className={`section-heading${light ? ' section-heading-light' : ''}`}>
      <span className="eyebrow"><i />{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export function TrustSection() {
  return (
    <section className="trust-section">
      <div className="container trust-inner trust-inner-testimonial">
        <Reveal className="trust-heading">
          <span className="eyebrow"><i />ORVION INDUSTRIES</span>
          <h2>A connected view of manufacturing work.</h2>
          <p>Bring engineering, planning, production, quality and business processes into one manufacturing platform with one shared source of operational truth.</p>
          <div className="trust-metrics" aria-label="Platform overview">
            <div><strong>10</strong><span>Connected stages</span></div>
            <div><strong>5</strong><span>Integrated systems</span></div>
            <div><strong>1</strong><span>Shared database</span></div>
          </div>
        </Reveal>
        <Reveal className="trust-quote trust-statement">
          <span className="trust-quote-mark" aria-hidden="true"><QuoteMarkIcon /></span>
          <p>
            One connected manufacturing platform for the workflows, records and teams that move a product from design to delivery.
          </p>
          <div className="trust-quote-attribution">
            <span><strong>ORVION INDUSTRIES</strong><small>Manufacturing operating system</small></span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function WorkflowSection() {
  return (
    <section id="workflow" className="workflow-section section-pad">
      <div className="container">
        <div className="workflow-intro">
          <SectionHeading
            eyebrow="FROM ENGINEERING TO ACCOUNTING"
            title={<>From CAD<br />to cash.</>}
            description="Engineering, planning, production, quality and accounting work from the same connected information. Eliminate repetitive data entry, disconnected workflows and unnecessary reconciliation between systems."
          />
          <Link className="text-link" to={ROUTES.suite}>Explore the platform <ArrowUpRight size={15} /></Link>
        </div>
        <Reveal>
          <div className="workflow-map">
            <div className="workflow-map-top"><span>THE ORVION OPERATING MODEL</span><span>10 CONNECTED STAGES</span></div>
            <div className="workflow-track">
              {workflows.map((name, index) => (
                <div className="workflow-step" key={name}>
                  <span className="workflow-node">{index < 5 ? <Check size={13} /> : <span />}</span>
                  <span className="workflow-number">0{index + 1}</span>
                  <span className="workflow-name">{name}</span>
                </div>
              ))}
            </div>
            <div className="workflow-map-bottom"><span>ONE SHARED DATA MODEL</span><span><i /> LIVE AS WORK HAPPENS</span></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function FeatureSection({ eyebrow, title, description, bullets, variant, number, visualLabel, reverse = false }) {
  const sectionId = variant === 'production'
    ? 'production'
    : variant === 'traceability'
      ? 'quality'
      : variant === 'inventory'
        ? 'inventory'
        : 'planning';

  return (
    <section id={sectionId} className={`feature-section section-pad${reverse ? ' feature-reverse' : ''}`}>
      <div className="container feature-grid">
        <Reveal className="feature-visual">
          <div className="feature-visual-top"><span>{visualLabel}</span><span>PRODUCT PREVIEW</span></div>
          <DashboardMockup variant={variant} />
          <span className="visual-footnote">ILLUSTRATIVE WORKSPACE · SAMPLE DATA</span>
        </Reveal>
        <Reveal className="feature-copy" delay={0.08}>
          <span className="eyebrow"><i />{eyebrow}</span>
          <span className="feature-number">{number}<span> / 03</span></span>
          <h2>{title}</h2>
          <p>{description}</p>
          <ul className="feature-list">
            {bullets.map((bullet) => <li key={bullet}><span><Check size={12} /></span>{bullet}</li>)}
          </ul>
          <Link className="text-link" to={ROUTES.suite}>Explore the platform <ArrowUpRight size={15} /></Link>
        </Reveal>
      </div>
    </section>
  );
}

export function SuiteSection() {
  return (
    <section id="suite" className="suite-section section-pad">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="THE MANUFACTURING OPERATING SYSTEM"
            title={<>Five systems.<br /><span>One connected database.</span></>}
            description="Bring your entire manufacturing operation together with integrated business management, production planning, execution, quality and maintenance tools."
            light
          />
        </Reveal>
        <div className="suite-grid">
          {suiteItems.map(({ code, name, detail, icon: Icon, links }, index) => (
            <Reveal delay={index * 0.06} key={code}>
              <article className="suite-card" id={code === 'ERP' ? 'inventory' : undefined}>
                <div className="suite-card-head"><span className="suite-icon"><Icon size={17} strokeWidth={1.6} /></span><span className="suite-code">{code}</span></div>
                <h3>{name}</h3>
                <p>{detail}</p>
                <div className="suite-card-links">{links.map((link) => <span key={link}>{link}<ArrowUpRight size={11} /></span>)}</div>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="suite-bottom"><span>ERP · MRP · MES · QMS · CMMS</span><Link className="text-link text-link-light" to={ROUTES.contactSection}>Talk through your operation <ArrowUpRight size={15} /></Link></div>
      </div>
    </section>
  );
}

export function InfrastructureSection() {
  return (
    <section id="infrastructure" className="infrastructure-section section-pad">
      <div className="container infrastructure-grid">
        <Reveal className="infrastructure-copy">
          <span className="eyebrow"><i />MULTI-ENTITY · MULTI-LOCATION</span>
          <h2>Manage every facility from one connected system.</h2>
          <p>Operate multiple facilities, business entities and manufacturing locations without losing visibility. Manage different currencies, accounting structures and tax configurations while maintaining consolidated financial reporting.</p>
          <ul className="infrastructure-points">
            <li><span><Check size={12} /></span>Multi-entity accounting and intercompany transactions.</li>
            <li><span><Check size={12} /></span>Individual currency, accounting and tax configurations.</li>
            <li><span><Check size={12} /></span>Centralized planning with inter-location inventory transfers.</li>
          </ul>
          <Link className="text-link" to={ROUTES.contactSection}>Discuss deployment <ArrowUpRight size={15} /></Link>
        </Reveal>
        <Reveal className="infrastructure-visual" delay={0.08}>
          <div className="infra-visual-head"><span>4 ENTITIES · 2 CURRENCIES · ONE LEDGER</span><span className="infra-status"><i />CONSOLIDATED</span></div>
          <div className="infra-diagram">
            <div className="infra-node infra-node-primary"><span className="infra-node-mark"><BuildingIcon size={20} /></span><strong>GROUP OPERATIONS</strong><small>Consolidated financial view</small></div>
            <div className="infra-connectors"><span /><span /><span /></div>
            <div className="infra-node-row">
              <div className="infra-node"><span className="infra-node-mark"><Factory size={17} /></span><strong>ENTITY 01</strong><small>Production & quality</small></div>
              <div className="infra-node"><span className="infra-node-mark"><Braces size={17} /></span><strong>ENTITY 02</strong><small>Finance & purchasing</small></div>
              <div className="infra-node"><span className="infra-node-mark"><ScanLine size={17} /></span><strong>FACILITIES</strong><small>People · parts · machines</small></div>
            </div>
            <div className="infra-data-line"><span /> SHARED PLANNING · LOCAL OPERATIONS <span /></div>
          </div>
          <div className="infra-visual-foot"><span>ORVION / MULTI-ENTITY</span><span>01 — 04</span></div>
        </Reveal>
      </div>
    </section>
  );
}

const selfHostedFeatures = [
  {
    label: 'REGULATED WORKLOADS',
    title: 'Design your controlled deployment.',
    detail: "Support CMMC- and ITAR-oriented workflows by keeping approved data within your private cloud or on-premises infrastructure. ORVION provides deployment support; certification status must be confirmed for your environment.",
    icon: ShieldCheck,
  },
  {
    label: 'YOUR DATABASE',
    title: 'Maintain control over your system of record.',
    detail: 'Connect your manufacturing operations through a unified database. Maintain control over network access, encryption, backups and data retention.',
    icon: Database,
  },
  {
    label: 'CONFIGURATION',
    title: 'Adapt the platform to your operation.',
    detail: "Use documented APIs and deployment boundaries to connect approved manufacturing data, extend workflows and align the platform with your network, backup and retention requirements.",
    icon: Code2,
  },
];

export function SelfHostedSection() {
  return (
    <section id="self-hosted-preview" className="self-hosted-preview section-pad">
      <div className="container">
        <div className="self-hosted-intro">
          <div>
            <span className="eyebrow"><i />SELF-HOSTED</span>
            <h2>Run ORVION on infrastructure you control.</h2>
          </div>
          <div className="self-hosted-actions">
            <Link className="button button-primary" to={ROUTES.selfHosting}>Explore Self-Hosting <ArrowUpRight size={14} /></Link>
            {EXTERNAL_LINKS.sourceCode
              ? <a className="button button-secondary" href={EXTERNAL_LINKS.sourceCode} target="_blank" rel="noopener noreferrer">View Source Code <ArrowUpRight size={14} /></a>
              : <button className="button button-secondary" type="button" disabled title="Source repository URL not supplied">View Source Code <ArrowUpRight size={14} /></button>}
          </div>
        </div>
        <div className="self-hosted-grid">
          {selfHostedFeatures.map(({ label, title, detail, icon: Icon }, index) => (
            <Reveal key={label} delay={index * 0.05}>
              <article className="self-hosted-card">
                <div className="self-hosted-card-top"><Icon size={18} /><span>{label}</span></div>
                <h3>{title}</h3>
                <p>{detail}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const apiOperations = [
  'sales.insertQuote',
  'production.insertJob',
  'production.scheduleJob',
  'inventory.insertManualInventoryAdjustment',
  'sales.getSalesOrders',
  'production.deleteJob',
];

const apiLanguages = ['TypeScript', 'Python', 'Go', 'cURL', 'MCP'];

function getApiExample(language, operation) {
  const operationValue = JSON.stringify(operation);
  const request = operation === 'sales.insertQuote'
    ? '{\n  "customerId": "CUST-1842",\n  "partNumber": "SH-1000-C",\n  "quantity": 50,\n  "requestedDate": "2026-01-30"\n}'
    : operation === 'production.scheduleJob'
      ? '{\n  "jobId": "WO-24108",\n  "workCenterId": "CNC-CELL-02",\n  "startDate": "2026-01-22T08:00:00Z"\n}'
      : '{\n  "operation": "' + operation + '",\n  "payload": {}\n}';
  const response = '{\n  "success": true,\n  "recordId": "' + (operation.startsWith('production') ? 'WO-24108' : 'QT-1842') + '"\n}';
  const examples = {
    TypeScript: `const result = await orvion.operations.call({ operation: ${operationValue}, payload });\n// response: ${response.replace(/\n/g, ' ')}`,
    Python: `response = orvion.call(\n  operation=${operationValue},\n  payload=${request.replace(/"/g, "'").replace('{\n', '{').replace('\n}', '}')}\n)`,
    Go: `payload := []byte(\`${request}\`)\noperation := ${operationValue}\n// POST /v1/operations/execute\n// ${response.replace(/\n/g, ' ')}`,
    'cURL': `curl -X POST https://api.example/v1/operations/execute \\\n  -H "Authorization: Bearer $ORVION_API_KEY" \\\n  -d '${request.replace(/\n/g, '')}'`,
    MCP: `Tool: execute_operation\nOperation: ${operation}\nInput:\n${request}`,
  };
  return examples[language];
}

export function ApiSection() {
  const [operation, setOperation] = useState(apiOperations[0]);
  const [language, setLanguage] = useState(apiLanguages[0]);
  const codeExample = getApiExample(language, operation).split('\n');

  return (
    <section id="api" className="api-section section-pad">
      <div className="container">
        <div className="api-section-intro">
          <div>
            <span className="eyebrow"><i />ORVION API</span>
            <h2>Connect every manufacturing workflow.</h2>
            <p>The ORVION API provides a unified interface for connecting manufacturing operations, business applications and external services. Every operation validates incoming data, processes dependent records and enforces the appropriate access permissions.</p>
          </div>
          <div className="api-doc-actions">
            <Link className="button button-secondary" to={ROUTES.mcpDocs}>MCP Documentation <ArrowUpRight size={14} /></Link>
            <Link className="button button-primary" to={ROUTES.apiDocs}>API Documentation <ArrowUpRight size={14} /></Link>
          </div>
        </div>
        <div className="api-demo">
          <div className="api-operations">
            <div className="api-operations-heading"><span>OPERATIONS</span><span>{apiOperations.length} EXAMPLES</span></div>
            {apiOperations.map((item) => (
              <button
                type="button"
                key={item}
                className={`api-operation${operation === item ? ' is-selected' : ''}`}
                aria-label={item}
                aria-pressed={operation === item}
                onClick={() => setOperation(item)}
              >
                <span>{item.split('.')[0]}</span>{item.split('.')[1]}
              </button>
            ))}
          </div>
          <div className="api-example-panel">
            <div className="api-example-heading"><span>OPERATION EXAMPLE</span><span>SCHEMA DETAILS IN DOCUMENTATION</span></div>
            <div className="api-language-tabs" role="tablist" aria-label="Code example language">
              {apiLanguages.map((item) => (
                <button
                  type="button"
                  role="tab"
                  key={item}
                  aria-selected={language === item}
                  onClick={() => setLanguage(item)}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="api-code-output" role="tabpanel" aria-label={`${language} example`}>
              <div><span>01</span><code>{codeExample[0]}</code></div>
              <div><span>02</span><code>{codeExample[1]}</code></div>
            </div>
            <p className="api-example-note">Illustrative operation selection; use the API documentation for executable endpoints, authentication and request schemas.</p>
          </div>
        </div>
        <div className="api-feature-grid">
          <article><span>HTTP</span><h3>Every operation is accessible through an API endpoint.</h3><p>Use standardized HTTP endpoints to interact with manufacturing operations. Authenticate using scoped API keys and retrieve structured responses.</p></article>
          <article><span>MCP</span><h3>One integration server for AI applications.</h3><p>Connect compatible AI assistants to your manufacturing data through a unified tool interface.</p></article>
          <article><span>OPENAPI</span><h3>Generate typed clients for your preferred programming language.</h3><p>Use the public API specification to generate clients for TypeScript, Python, Go, Ruby, C# and PHP.</p></article>
        </div>
      </div>
    </section>
  );
}

export function IntegrationsSection() {
  return (
    <section id="integrations" className="integrations-section section-pad">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="CONNECTED SYSTEMS"
            title={<>Connect the tools<br />your teams already use.</>}
            description="ORVION connects your manufacturing environment with the engineering, communication, financial and business applications your teams already depend on."
          />
        </Reveal>
        <div className="integration-directory">
          {integrationGroups.map(({ title, items, mode }, index) => (
            <Reveal key={title} delay={index * 0.035}>
              <section className="integration-directory-group" aria-labelledby={`integration-group-${index}`}>
                <h3 id={`integration-group-${index}`}><span>0{index + 1}</span>{title}</h3>
                <p className="integration-directory-mode">{mode}</p>
                <div className="integration-directory-list">
                  {items.map((item) => <span className="integration-directory-item" key={item}>{item}</span>)}
                </div>
              </section>
            </Reveal>
          ))}
        </div>
        <p className="integration-logos-note">Integration names are shown as text; no third-party logos are reproduced.</p>
        <div className="integration-contact-link"><Link className="text-link" to={ROUTES.developers}>Discuss an integration <ArrowUpRight size={15} /></Link></div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="contact-section">
      <div className="container contact-inner">
        <Reveal className="contact-copy">
          <span className="eyebrow eyebrow-light"><i />30-DAY TRIAL · NO SALES CALL</span>
          <h2>Ship faster than your competitors can quote.</h2>
          <p>Create your ORVION workspace, import your manufacturing data and connect your existing tools. Choose a managed cloud environment or deploy the platform on infrastructure you control.</p>
          <p className="contact-pricing-summary">Cloud and self-hosted plans are scoped by facilities, entities and operational requirements. <Link to={ROUTES.pricing}>View deployment options <ArrowUpRight size={12} /></Link></p>
        </Reveal>
        <Reveal className="contact-actions" delay={0.1}>
          <Link className="button button-contact" to={ROUTES.signup}>
            Start Free <ArrowUpRight size={15} />
          </Link>
          <Link className="button button-secondary contact-sales-link" to={ROUTES.contact}>Contact Sales <ArrowUpRight size={15} /></Link>
          <Link className="contact-secondary" to={ROUTES.selfHosting}><span>Or explore self-hosting.</span><ArrowDownRight size={15} /></Link>
        </Reveal>
      </div>
      <div className="contact-watermark" aria-hidden="true">O</div>
    </section>
  );
}

function PendingFooterLink({ children }) {
  return <span className="footer-link-pending" aria-disabled="true" title="Destination to be confirmed">{children}</span>;
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand-block">
            <Brand />
            <p>ORVION INDUSTRIES</p>
          </div>
          <div className="footer-column">
            <span>SOCIAL</span>
            <div className="footer-social-links">
              {socialLinks.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} — ORVION Industries`} title={`${label} — opens in a new tab`}>
                  <Icon size={15} strokeWidth={1.7} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
          <div className="footer-column">
            <span>COMPANY</span>
            <a href={ROUTES.brandAssets} target="_blank" rel="noopener noreferrer">Brand Assets <ArrowUpRight size={11} /></a>
            <Link to={ROUTES.contact}>Contact</Link>
            <Link to={ROUTES.contact}>Sales</Link>
          </div>
          <div className="footer-column">
            <span>PRODUCT</span>
            <Link to={ROUTES.about}>Build vs. Buy</Link>
            <Link to={ROUTES.developers}>Developers</Link>
            <Link to={ROUTES.apiDocs}>Documentation</Link>
             <Link to={ROUTES.pricing}>Pricing</Link>
            <Link to={ROUTES.selfHosting}>Self-Hosted</Link>
           </div>
          <div className="footer-column">
            <span>LEGAL</span>
            <PendingFooterLink>Privacy Policy</PendingFooterLink>
            <PendingFooterLink>Terms of Service</PendingFooterLink>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} ORVION INDUSTRIES. ALL RIGHTS RESERVED.</span>
          <span className="footer-location"><i /> System Status: Operational</span>
          <Link to={ROUTES.top}>BACK TO TOP <ArrowUpRight size={12} /></Link>
        </div>
      </div>
    </footer>
  );
}
