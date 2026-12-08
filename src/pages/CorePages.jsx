import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Check,
  Cloud,
  Factory,
  GitBranch,
  Layers3,
  LockKeyhole,
  Network,
  Server,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import DashboardMockup from '../components/DashboardMockup';
import Reveal from '../components/Reveal';
import { EXTERNAL_LINKS, ROUTES } from '../config/siteLinks';

function PageIntro({ eyebrow, title, description, actions }) {
  return (
    <section className="page-hero">
      <div className="container">
        <Reveal>
          <span className="eyebrow"><i />{eyebrow}</span>
          <h1>{title}</h1>
          <p>{description}</p>
          {actions && <div className="page-hero-actions">{actions}</div>}
        </Reveal>
      </div>
    </section>
  );
}

function PageCta({ eyebrow, title, description }) {
  return (
    <section className="page-cta">
      <div className="container page-cta-inner">
        <div>
          <span className="eyebrow eyebrow-light"><i />{eyebrow}</span>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <Link className="button button-primary" to={ROUTES.contact}>
          Talk with our team <ArrowUpRight size={15} />
        </Link>
      </div>
    </section>
  );
}

const principles = [
  {
    number: '01',
    title: 'One shared picture',
    description: 'Bring engineering, planning and production into a common view of the work.',
    icon: Workflow,
  },
  {
    number: '02',
    title: 'Built around the part',
    description: 'Keep product structure, material and process context connected as work moves.',
    icon: Boxes,
  },
  {
    number: '03',
    title: 'Clear at every handoff',
    description: 'Make progress, ownership and next steps easier to see across the operation.',
    icon: GitBranch,
  },
];

export function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="ABOUT ORVION INDUSTRIES"
        title={<>Built around the work<br />of making things.</>}
        description="ORVION brings the moving parts of manufacturing into one clear operating picture — from product definition to production and quality."
        actions={<Link className="button button-primary" to={ROUTES.contact}>Meet the platform <ArrowUpRight size={15} /></Link>}
      />
      <section className="page-section about-section">
        <div className="container about-grid">
          <Reveal>
            <span className="eyebrow"><i />A CONNECTED APPROACH</span>
            <h2>Less re-keying.<br />More forward motion.</h2>
          </Reveal>
          <Reveal className="about-copy" delay={0.08}>
            <p>Manufacturing work crosses teams, tools and physical spaces. When each handoff starts from a different version of the truth, small gaps become costly delays.</p>
            <p>ORVION is designed to keep product, material, production and quality context together, so people can make informed decisions while the work is still moving.</p>
          </Reveal>
        </div>
      </section>
      <section className="page-section principles-section">
        <div className="container">
          <div className="page-section-heading">
            <span className="eyebrow"><i />HOW WE THINK</span>
            <h2>Make the work easier to see.</h2>
          </div>
          <div className="principle-grid">
            {principles.map(({ number, title, description, icon: Icon }, index) => (
              <Reveal key={number} delay={index * 0.06}>
                <article className="principle-card">
                  <div className="principle-card-top"><span>{number}</span><Icon size={18} strokeWidth={1.5} /></div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <PageCta
        eyebrow="ORVION INDUSTRIES"
        title="Bring the whole operation into view."
        description="Explore how one connected manufacturing system could fit your team's work."
      />
    </>
  );
}

const deploymentOptions = {
  cloud: [
    { title: 'A focused starting point', tag: 'ONE OPERATION', icon: Cloud, details: ['Core manufacturing workflows', 'Shared operational records', 'A guided look at your requirements'] },
    { title: 'Connected teams', tag: 'CROSS-FUNCTIONAL', icon: Workflow, details: ['Engineering through production', 'Inventory and purchasing context', 'Quality records alongside the work'] },
    { title: 'More locations in view', tag: 'MULTI-SITE', icon: Network, details: ['A consistent operational picture', 'Work across teams and facilities', 'Deployment needs reviewed together'] },
  ],
  selfHosted: [
    { title: 'Your environment', tag: 'SELF-MANAGED', icon: Server, details: ['Discuss your hosting requirements', 'Keep deployment decisions in view', 'Plan access around your organization'] },
    { title: 'Your security boundary', tag: 'CONTROLLED ACCESS', icon: LockKeyhole, details: ['Review data handling needs', 'Map roles to real workflows', 'Discuss your environment with our team'] },
    { title: 'Your operating model', tag: 'MULTI-SITE', icon: Network, details: ['Connect teams across locations', 'Keep shared processes visible', 'Shape rollout around the operation'] },
  ],
};

export function PricingPage() {
  const [deployment, setDeployment] = useState('cloud');
  const options = deploymentOptions[deployment];

  return (
    <>
      <PageIntro
        eyebrow="PRICING · DEPLOYMENT"
        title={<>A clear view of<br />what fits your operation.</>}
        description="The right setup depends on your teams, workflows and deployment needs. Tell us how you work and we can help you explore the options."
        actions={<Link className="button button-primary" to={ROUTES.contact}>Discuss your requirements <ArrowUpRight size={15} /></Link>}
      />
      <section className="page-section pricing-section">
        <div className="container">
          <div className="pricing-intro">
            <div>
              <span className="eyebrow"><i />DEPLOYMENT OPTIONS</span>
              <h2>Start with the way you work.</h2>
            </div>
            <div className="deployment-tabs" role="tablist" aria-label="Deployment model">
              <button type="button" role="tab" aria-selected={deployment === 'cloud'} onClick={() => setDeployment('cloud')}>
                <Cloud size={14} /> Cloud
              </button>
              <button type="button" role="tab" aria-selected={deployment === 'selfHosted'} onClick={() => setDeployment('selfHosted')}>
                <Server size={14} /> Self-hosted
              </button>
            </div>
          </div>
          <div className="pricing-grid" role="tabpanel" aria-label={deployment === 'cloud' ? 'Cloud options' : 'Self-hosted options'}>
            {options.map(({ title, tag, icon: Icon, details }, index) => (
              <Reveal key={title} delay={index * 0.05}>
                <article className={`pricing-card${index === 1 ? ' pricing-card-featured' : ''}`}>
                  <div className="pricing-card-top"><span>{tag}</span><Icon size={18} strokeWidth={1.5} /></div>
                  <h3>{title}</h3>
                  <p>Let's map the capabilities and deployment approach to the needs of your team.</p>
                  <div className="pricing-contact">Discuss with ORVION</div>
                  <ul>{details.map((detail) => <li key={detail}><Check size={13} />{detail}</li>)}</ul>
                  <Link className="button button-secondary" to={ROUTES.contact}>Start a conversation <ArrowUpRight size={14} /></Link>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="pricing-note">Pricing and deployment details are discussed directly with the ORVION team. Cloud trial scope, included facilities and self-hosted support terms should be confirmed before rollout.</p>
        </div>
      </section>
      <PageCta
        eyebrow="A GOOD PLACE TO START"
        title="Tell us what your factory needs."
        description="We'll start with your workflows and deployment requirements."
      />
    </>
  );
}

const selfHostFaqs = [
  {
    question: 'Can ORVION be deployed in a private environment?',
    answer: 'Deployment requirements vary by organization. Share your environment and data needs with our team so we can discuss a suitable approach.',
  },
  {
    question: 'Can multiple facilities work from one operating picture?',
    answer: 'The product is designed to connect planning, inventory, production and quality context across teams. The right setup depends on your operating model.',
  },
  {
    question: 'How do access and governance fit in?',
    answer: 'We can review how people work, which information they need, and the controls your organization expects before discussing a deployment.',
  },
];

function DeploymentDiagram() {
  return (
    <div className="deployment-diagram" aria-label="Illustrative manufacturing system deployment diagram">
      <div className="deployment-diagram-head"><span>ORVION / DEPLOYMENT MODEL</span><span><i /> ILLUSTRATIVE</span></div>
      <div className="deployment-core"><Network size={20} /><strong>ORVION WORKSPACE</strong><small>Shared manufacturing context</small></div>
      <div className="deployment-branches" aria-hidden="true"><span /><span /><span /></div>
      <div className="deployment-nodes">
        <div><Factory size={17} /><strong>FACILITIES</strong><small>Teams and work centres</small></div>
        <div><Layers3 size={17} /><strong>PRODUCT DATA</strong><small>Parts and revisions</small></div>
        <div><ShieldCheck size={17} /><strong>QUALITY</strong><small>Inspection records</small></div>
      </div>
      <div className="deployment-diagram-foot">DEPLOYMENT REQUIREMENTS REVIEWED WITH YOUR TEAM</div>
    </div>
  );
}

export function SelfHostedPage() {
  return (
    <>
      <PageIntro
        eyebrow="DEPLOYMENT · CONTROL"
        title={<>Your operation.<br />Your environment.</>}
        description="Keep deployment decisions connected to the way your teams build, inspect and move product. Explore requirements with ORVION before choosing an approach."
        actions={
          <>
            <Link className="button button-primary" to={ROUTES.contact}>Discuss deployment <ArrowUpRight size={15} /></Link>
            <Link className="button button-secondary" to={ROUTES.pricing}>View deployment options</Link>
          </>
        }
      />
      <section className="page-section deployment-section">
        <div className="container deployment-grid">
          <Reveal className="deployment-copy">
            <span className="eyebrow"><i />A FIT FOR YOUR OPERATIONS</span>
            <h2>One product picture across the places you work.</h2>
            <p>Manufacturing teams need visibility without losing control of how their systems are operated. Start with the people, facilities and data that shape your requirements.</p>
            <ul className="page-check-list">
              <li><Check size={14} />Map workflows and ownership</li>
              <li><Check size={14} />Review infrastructure and access needs</li>
              <li><Check size={14} />Plan a rollout around the operation</li>
            </ul>
          </Reveal>
          <Reveal delay={0.08}><DeploymentDiagram /></Reveal>
        </div>
      </section>
      <section className="page-section deployment-product">
        <div className="container">
          <div className="page-section-heading">
            <span className="eyebrow"><i />A CONNECTED WORKSPACE</span>
            <h2>Keep the operational details close to the work.</h2>
          </div>
          <Reveal className="deployment-dashboard"><DashboardMockup variant="overview" /></Reveal>
        </div>
      </section>
      <section className="page-section faq-section">
        <div className="container faq-grid">
          <div className="page-section-heading">
            <span className="eyebrow"><i />COMMON QUESTIONS</span>
            <h2>Plan with the right context.</h2>
          </div>
          <div className="faq-list">
            {selfHostFaqs.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}<ArrowRight size={15} /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <PageCta
        eyebrow="DEPLOYMENT"
        title="Make the environment part of the plan."
        description="Share your security, hosting and workflow requirements with our team."
      />
    </>
  );
}

const integrationAreas = [
  { title: 'Engineering context', details: 'Keep product definitions and revision decisions close to planning.', icon: Layers3 },
  { title: 'Operational signals', details: 'Bring shop-floor progress into the shared view of production.', icon: Factory },
  { title: 'Business systems', details: 'Explore how purchasing, inventory and finance connect to the work.', icon: Boxes },
];

const apiReferenceOperations = [
  'sales.insertQuote',
  'production.insertJob',
  'production.scheduleJob',
  'inventory.insertManualInventoryAdjustment',
  'sales.getSalesOrders',
  'production.deleteJob',
];

export function DevelopersPage() {
  return (
    <>
      <PageIntro
        eyebrow="DEVELOPERS · INTEGRATIONS"
        title={<>Build around the<br />work of manufacturing.</>}
        description="A connected product is easier to extend when workflows, data and ownership are designed together. Explore integration requirements with the ORVION team."
        actions={<Link className="button button-primary" to={ROUTES.contact}>Discuss an integration <ArrowUpRight size={15} /></Link>}
      />
      <section className="page-section developer-section">
        <div className="container developer-intro-grid">
          <Reveal>
            <span className="eyebrow"><i />OPEN BY DESIGN</span>
            <h2>Keep the right context moving between systems.</h2>
          </Reveal>
          <Reveal className="developer-intro-copy" delay={0.08}>
            <p>Every manufacturing team has a different mix of design tools, business systems and shop-floor workflows. Start by identifying the records, events and people that need to stay connected.</p>
            <p>ORVION can help map those handoffs into an integration plan that fits your operation.</p>
          </Reveal>
        </div>
      </section>
      <section id="areas" className="page-section integration-areas-section">
        <div className="container">
          <div className="page-section-heading">
            <span className="eyebrow"><i />INTEGRATION AREAS</span>
            <h2>Connect the work, not just the tools.</h2>
          </div>
          <div className="integration-area-grid">
            {integrationAreas.map(({ title, details, icon: Icon }, index) => (
              <Reveal key={title} delay={index * 0.05}>
                <article className="integration-area-card">
                  <span className="integration-area-icon"><Icon size={18} /></span>
                  <span className="integration-area-number">0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{details}</p>
                  <Link to={ROUTES.contact}>Explore with our team <ArrowUpRight size={13} /></Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section id="api-reference" className="page-section api-reference-section">
        <div className="container api-reference-grid">
          <div>
            <span className="eyebrow"><i />API DOCUMENTATION</span>
            <h2>Choose an operation and work from its schema.</h2>
            <p>Use the supported API operations to connect sales, production and inventory workflows. Request fields and access requirements are defined by each operation.</p>
            <Link className="text-link" to={ROUTES.apiExplorer}>View the interactive operation explorer <ArrowUpRight size={15} /></Link>
          </div>
          <div className="api-reference-operations">
            {apiReferenceOperations.map((operation) => <code key={operation}>{operation}</code>)}
          </div>
          <div id="mcp-reference" className="mcp-reference-card">
            <span className="eyebrow"><i />MODEL CONTEXT PROTOCOL</span>
            <h3>Connect compatible assistants through MCP.</h3>
            <p>Use the ORVION MCP interface to make approved manufacturing operations available to supported AI applications.</p>
          </div>
        </div>
      </section>
      <section className="page-section developer-flow-section">
        <div className="container developer-flow-grid">
          <Reveal>
            <span className="eyebrow"><i />A PRACTICAL START</span>
            <h2>Begin with one important handoff.</h2>
            <p>Map the record, the event that changes it, and the people who need the result. A focused integration plan makes ownership and next steps visible from the outset.</p>
            <Link className="text-link" to={ROUTES.contact}>Talk through a workflow <ArrowUpRight size={15} /></Link>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="developer-flow-card" aria-label="Illustrative system handoff flow">
              <div className="developer-flow-head"><span>WORKFLOW MAP</span><span>EXAMPLE</span></div>
              <div className="developer-flow-step"><span>01</span><div><strong>Product definition</strong><small>Part, revision, requirements</small></div><Layers3 size={17} /></div>
              <div className="developer-flow-connector"><i /></div>
              <div className="developer-flow-step"><span>02</span><div><strong>Production planning</strong><small>Material and capacity context</small></div><Workflow size={17} /></div>
              <div className="developer-flow-connector"><i /></div>
              <div className="developer-flow-step"><span>03</span><div><strong>Shop-floor execution</strong><small>Progress and quality signals</small></div><Factory size={17} /></div>
            </div>
          </Reveal>
        </div>
      </section>
      <PageCta
        eyebrow="DEVELOPER RELATIONS"
        title="Make the next handoff a connected one."
        description="Share the tools and workflows you want to bring together."
      />
    </>
  );
}

export function ContactPage() {
  const contactEmail = EXTERNAL_LINKS.contactEmail;

  return (
    <>
      <PageIntro
        eyebrow="CONTACT · ORVION INDUSTRIES"
        title={<>Let's talk about<br />how your team works.</>}
        description={contactEmail
          ? 'Tell us a little about your manufacturing operation and what you want to improve. Your email app will open with the message ready to send.'
          : "Contact options are being finalized while ORVION's official contact inbox is confirmed."}
      />
      <section className="page-section contact-page-section">
        <div className="container contact-page-grid">
          <div className="contact-page-aside">
            <span className="eyebrow"><i />START A CONVERSATION</span>
            <h2>Bring your questions.</h2>
            <p>We can start with the workflows, systems and constraints that matter to your team.</p>
            <div className="contact-aside-note"><span><ShieldCheck size={16} /></span><p>Your message is prepared in your own email application before it is sent.</p></div>
          </div>
          <form id="contact-form" className="contact-form" action={contactEmail ? `mailto:${contactEmail}` : undefined} method="post" encType="text/plain">
            <label>
              <span>Your name</span>
              <input autoComplete="name" name="name" placeholder="Name" required disabled={!contactEmail} />
            </label>
            <div className="contact-form-row">
              <label>
                <span>Work email</span>
                <input autoComplete="email" name="email" placeholder="you@company.com" required type="email" disabled={!contactEmail} />
              </label>
              <label>
                <span>Company</span>
                <input autoComplete="organization" name="company" placeholder="Company name" required disabled={!contactEmail} />
              </label>
            </div>
            <label>
              <span>How can we help?</span>
              <textarea name="message" placeholder="Tell us about your operation and what you are looking to solve." required rows="5" disabled={!contactEmail} />
            </label>
            <button className="button button-primary" type="submit" disabled={!contactEmail}>Continue to email <ArrowUpRight size={15} /></button>
            {!contactEmail && <p className="contact-form-pending" role="status">This form will be activated when the official contact inbox is confirmed.</p>}
          </form>
        </div>
      </section>
    </>
  );
}

function RoutePlaceholderPage({ eyebrow, title, description, actions, note }) {
  return (
    <>
      <PageIntro eyebrow={eyebrow} title={title} description={description} actions={actions} />
      <section className="page-section route-placeholder">
        <div className="container">
          <span className="eyebrow"><i />IN PREPARATION</span>
          <h2>{note}</h2>
        </div>
      </section>
    </>
  );
}

export function SignupPage() {
  return (
    <RoutePlaceholderPage
      eyebrow="ORVION · SIGN UP"
      title={<>Create your<br />ORVION workspace.</>}
      description="Self-service signup is not available yet. A 30-day trial scope will be confirmed for your team, including included workflows, facilities and support."
      actions={<Link className="button button-primary" to={ROUTES.contact}>Contact Sales <ArrowUpRight size={15} /></Link>}
      note="Workspace creation will be available here once signup is ready."
    />
  );
}

export function ApiDocsPage() {
  return (
    <RoutePlaceholderPage
      eyebrow="DEVELOPERS · API"
      title={<>API documentation<br />is being prepared.</>}
      description="Detailed API reference content is not available yet. Explore the current illustrative operation selector while documentation is prepared."
      actions={<Link className="button button-primary" to={ROUTES.apiExplorer}>View API operation explorer <ArrowUpRight size={15} /></Link>}
      note="Executable endpoints, authentication details and request schemas will be documented here."
    />
  );
}

export function McpDocsPage() {
  return (
    <RoutePlaceholderPage
      eyebrow="DEVELOPERS · MCP"
      title={<>MCP documentation<br />is being prepared.</>}
      description="The ORVION MCP documentation is not available yet. Contact the team to discuss supported AI integrations."
      actions={<Link className="button button-primary" to={ROUTES.contact}>Discuss an integration <ArrowUpRight size={15} /></Link>}
      note="Setup instructions and supported MCP operations will be published here."
    />
  );
}
