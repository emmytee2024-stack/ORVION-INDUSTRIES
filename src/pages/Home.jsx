import {
  ContactSection,
  FeatureSection,
  InfrastructureSection,
  IntegrationsSection,
  ApiSection,
  SelfHostedSection,
  SuiteSection,
  TrustSection,
  WorkflowSection,
} from '../components/Sections';
import { Link } from 'react-router-dom';
import DashboardMockup from '../components/DashboardMockup';
import Reveal from '../components/Reveal';
import { ROUTES } from '../config/siteLinks';

function Home() {
  return (
    <>
      <section className="hero-section" aria-labelledby="hero-title">
        <div className="container hero-copy text-center">
          <Link className="announcement" to={ROUTES.selfHosting}>
            <span className="status-dot" aria-hidden="true" />
            Deploy in our cloud, your cloud or on-premises.
            <span className="announcement-arrow" aria-hidden="true">↗</span>
          </Link>
          <Reveal>
            <h1 id="hero-title">
              One manufacturing platform.
              <br className="desktop-break" /> From <span>engineering to accounting.</span>
            </h1>
            <p className="hero-description">
              Replace fragmented ERP, MRP, MES, QMS and CMMS workflows with one
              connected database. ORVION keeps engineering, planning,
              production, quality and cost in sync.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" to={ROUTES.signup}>
                Start Free <span aria-hidden="true">↗</span>
              </Link>
              <Link className="button button-secondary" to={ROUTES.contact}>Contact Sales</Link>
            </div>
          </Reveal>
        </div>
        <div className="container hero-product">
          <Reveal className="hero-dashboard-reveal">
            <DashboardMockup variant="overview" />
          </Reveal>
          <div className="hero-caption">
            <span>01 / 05</span>
            <span>Manufacturing, in one connected view</span>
            <span>Designed for the real world&nbsp; ↗</span>
          </div>
        </div>
      </section>

      <TrustSection />
      <WorkflowSection />
      <FeatureSection
        eyebrow="CONFIGURE TO ORDER"
        title="Generate every configuration from predefined rules."
        description="Define your product parameters once and let ORVION automatically generate the appropriate Bill of Materials, production routing and estimated pricing for every valid product configuration."
        bullets={[
          'Rule-based BOM and routing generation.',
          'Revision management with effective dates.',
          'Automatic cost calculation across configurations.',
        ]}
        variant="bom"
        number="01"
        visualLabel="PART CONFIGURATOR / BOM TREE"
      />
      <FeatureSection
        reverse
        eyebrow="MANUFACTURING EXECUTION"
        title="Run production with real-time operational data."
        description="Monitor materials, labour, production scans, scrap and operational deviations as they happen. Keep production schedules and job costs synchronized with actual shop-floor activities."
        bullets={[
          'Digital production travelers with work instructions.',
          'QR code and barcode tracking for individual units.',
          'Dynamic production scheduling based on available capacity.',
        ]}
        variant="production"
        number="02"
        visualLabel="SHOP FLOOR / JOB TRAVELER"
      />
      <FeatureSection
        eyebrow="QUALITY"
        title="Trace every product back to its source."
        description="Connect inspections, nonconformances, corrective actions and equipment calibrations directly to production activities. Access complete product histories, including materials, operators, measurements and production deviations."
        bullets={[
          'Complete serial and lot traceability.',
          'Nonconformance and corrective action workflows.',
          'Automated quality certificates generated from production data.',
        ]}
        variant="traceability"
        number="03"
        visualLabel="QUALITY / TRACEABILITY RECORD"
      />
      <InfrastructureSection />
      <SelfHostedSection />
      <SuiteSection />
      <ApiSection />
      <IntegrationsSection />
      <ContactSection />
    </>
  );
}

export default Home;
