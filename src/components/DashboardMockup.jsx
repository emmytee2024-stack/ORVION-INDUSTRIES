import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Boxes,
  Check,
  ChevronDown,
  CircleHelp,
  Command,
  Factory,
  Layers3,
  Search,
  Settings2,
  ShieldCheck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../config/siteLinks';

const jobs = [
  { order: 'WO-24108', product: 'Servo housing · Rev C', line: 'CNC CELL 02', progress: 82, state: 'In progress' },
  { order: 'WO-24112', product: 'Drive assembly · Rev A', line: 'ASSEMBLY 01', progress: 46, state: 'In progress' },
  { order: 'WO-24115', product: 'Sensor mount · Rev D', line: 'CNC CELL 01', progress: 18, state: 'Queued' },
];

const stockItems = [
  { part: 'Bearing, sealed 20mm', number: 'BR-2020', location: 'WH-A / Bin 04', available: '184 ea', status: 'Healthy' },
  { part: 'Aluminium billet, 6061', number: 'AL-6061-2', location: 'WH-A / Rack 12', available: '42 ea', status: 'Reorder' },
  { part: 'Retaining ring, 18mm', number: 'RR-0018', location: 'WH-B / Bin 08', available: '16 ea', status: 'Low stock' },
  { part: 'Fastener kit, M4', number: 'FK-M4-06', location: 'WH-A / Bin 02', available: '620 ea', status: 'Healthy' },
];

const navigation = [
  { name: 'Overview', icon: Activity },
  { name: 'Work orders', icon: Factory },
  { name: 'Inventory', icon: Boxes },
  { name: 'Quality', icon: ShieldCheck },
  { name: 'Engineering', icon: Layers3 },
];

function MetricCard({ label, value, delta, trend = 'up' }) {
  return (
    <div className="metric-card">
      <span className="metric-label">{label}</span>
      <div className="metric-value-row">
        <strong>{value}</strong>
        <span className={`metric-change ${trend}`}><ArrowUpRight size={12} />{delta}</span>
      </div>
      <span className="metric-period">vs. previous 30 days</span>
    </div>
  );
}

function OverviewContent() {
  return (
    <div className="overview-content">
      <div className="product-heading-row">
        <div>
          <div className="app-kicker">TUESDAY, OCTOBER 21, 2025</div>
          <h3>Good morning, Alex <span aria-hidden="true">✳</span></h3>
          <p>Here&apos;s what&apos;s happening across your operation.</p>
        </div>
        <button className="period-select" type="button">Last 30 days <ChevronDown size={13} /></button>
      </div>
      <div className="metric-grid">
        <MetricCard label="Open work orders" value="128" delta="+12.8%" />
        <MetricCard label="On-time delivery" value="96.4%" delta="+4.2%" />
        <MetricCard label="Inventory value" value="$482.6k" delta="+2.1%" />
        <MetricCard label="First pass yield" value="98.2%" delta="+1.6%" />
      </div>
      <div className="dashboard-lower-grid">
        <section className="chart-card" aria-label="Production output chart">
          <div className="mock-card-heading">
            <div><strong>Production output</strong><span>Finished units over time</span></div>
            <button type="button" className="chart-range">Weekly <ChevronDown size={12} /></button>
          </div>
          <div className="chart-legend"><span><i />Actual output</span><span><i />Planned</span></div>
          <div className="chart-area">
            <div className="chart-y-labels"><span>600</span><span>400</span><span>200</span><span>0</span></div>
            <svg viewBox="0 0 640 164" preserveAspectRatio="none" role="img" aria-label="Production output trending upward">
              <defs>
                <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#80a98c" stopOpacity=".22" />
                  <stop offset="100%" stopColor="#80a98c" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path className="chart-grid-line" d="M0 25H640 M0 69H640 M0 113H640 M0 157H640" />
              <path d="M0 125 C30 118 36 96 65 104 S110 122 135 91 S180 78 205 87 S245 100 270 70 S315 83 340 66 S380 70 405 52 S450 64 475 41 S520 57 545 36 S590 47 615 23 L640 29 L640 164 L0 164Z" fill="url(#chartFill)" />
              <path d="M0 125 C30 118 36 96 65 104 S110 122 135 91 S180 78 205 87 S245 100 270 70 S315 83 340 66 S380 70 405 52 S450 64 475 41 S520 57 545 36 S590 47 615 23 L640 29" fill="none" stroke="#71947b" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
              <path d="M0 139 C45 128 65 131 100 119 S160 123 198 107 S250 112 290 92 S350 99 390 81 S450 89 490 68 S550 76 590 57 S620 61 640 54" fill="none" stroke="#c6cbc4" strokeDasharray="5 5" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
          <div className="chart-x-labels"><span>Sep 23</span><span>Sep 30</span><span>Oct 07</span><span>Oct 14</span><span>Oct 21</span></div>
        </section>
        <section className="schedule-card" aria-label="Today's production schedule">
          <div className="mock-card-heading"><div><strong>Today&apos;s schedule</strong><span>4 work orders · 2 lines</span></div><button type="button" aria-label="More schedule options"><Settings2 size={15} /></button></div>
          <div className="schedule-list">
            <div className="schedule-item"><span className="schedule-time">08:00</span><span className="schedule-marker active" /><div><strong>Servo housing</strong><span>CNC Cell 02 · WO-24108</span></div><span className="schedule-status">RUNNING</span></div>
            <div className="schedule-item"><span className="schedule-time">10:30</span><span className="schedule-marker" /><div><strong>Drive assembly</strong><span>Assembly 01 · WO-24112</span></div></div>
            <div className="schedule-item"><span className="schedule-time">13:00</span><span className="schedule-marker" /><div><strong>Sensor mount</strong><span>CNC Cell 01 · WO-24115</span></div></div>
          </div>
        </section>
      </div>
      <section className="orders-card" aria-label="Recent work orders">
        <div className="mock-card-heading"><div><strong>Work in progress</strong><span>Live status from the shop floor</span></div><Link to={ROUTES.production}>View all <ArrowUpRight size={12} /></Link></div>
        <div className="orders-table-wrap">
          <table>
            <thead><tr><th>ORDER</th><th>PRODUCT</th><th>WORK CENTRE</th><th>PROGRESS</th><th>STATUS</th></tr></thead>
            <tbody>{jobs.map((job) => (
              <tr key={job.order}>
                <td className="order-id">{job.order}</td><td>{job.product}</td><td>{job.line}</td>
                <td><div className="table-progress"><span><i style={{ width: `${job.progress}%` }} /></span><b>{job.progress}%</b></div></td>
                <td><span className={`order-state ${job.state === 'Queued' ? 'queued' : ''}`}><i />{job.state}</span></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function BomsContent() {
  return (
    <div className="mini-app-content">
      <div className="mini-app-title"><div><span className="app-kicker">ENGINEERING / PRODUCT STRUCTURE</span><h3>Servo housing assembly</h3></div><span className="revision-chip"><Check size={12} /> REV C · RELEASED</span></div>
      <div className="bom-summary">
        <div><span>PART NUMBER</span><strong>SH-1000-C</strong></div><div><span>TOTAL COMPONENTS</span><strong>24 parts</strong></div><div><span>EST. BUILD COST</span><strong>$184.60</strong></div>
      </div>
      <div className="mini-table">
        <div className="mini-table-head"><span>COMPONENT</span><span>PART NUMBER</span><span>QTY</span><span>AVAILABILITY</span></div>
        <div><span><i className="part-dot green" /> Housing, machined</span><span>SH-1042</span><span>1 ea</span><b>In stock</b></div>
        <div><span><i className="part-dot blue" /> Bearing, sealed 20mm</span><span>BR-2020</span><span>2 ea</span><b>In stock</b></div>
        <div><span><i className="part-dot amber" /> Retaining ring</span><span>RR-0018</span><span>1 ea</span><b className="low-stock">Low stock</b></div>
        <div><span><i className="part-dot slate" /> Fastener kit, M4</span><span>FK-M4-06</span><span>4 ea</span><b>In stock</b></div>
      </div>
      <div className="bom-footnote"><span><Layers3 size={14} /> 3 levels · 24 components</span><span>Cost roll-up complete <Check size={13} /></span></div>
      <div className="bom-exception"><strong>MRP signal</strong><span>RR-0018 fell below reorder point; a replenishment review is suggested.</span></div>
    </div>
  );
}

function InventoryContent() {
  return (
    <div className="mini-app-content inventory-content">
      <div className="mini-app-title">
        <div><span className="app-kicker">INVENTORY / MATERIAL AVAILABILITY</span><h3>Parts &amp; materials</h3></div>
        <span className="revision-chip"><Activity size={12} /> LIVE STOCK</span>
      </div>
      <div className="bom-summary">
        <div><span>ACTIVE PARTS</span><strong>1,284 SKUs</strong></div>
        <div><span>REORDER SIGNALS</span><strong className="low-stock-text">12 items</strong></div>
        <div><span>OPEN PURCHASE ORDERS</span><strong>08 orders</strong></div>
      </div>
      <div className="mini-table inventory-table">
        <div className="mini-table-head"><span>PART</span><span>PART NUMBER</span><span>LOCATION</span><span>AVAILABLE</span></div>
        {stockItems.map((item) => (
          <div key={item.number}>
            <span><i className={`part-dot ${item.status === 'Reorder' ? 'amber' : item.status === 'Low stock' ? 'blue' : 'green'}`} />{item.part}</span>
            <span>{item.number}</span>
            <span>{item.location}</span>
            <b className={item.status === 'Healthy' ? '' : 'low-stock'}>{item.available}</b>
          </div>
        ))}
      </div>
      <div className="bom-footnote"><span><Boxes size={14} /> 3 locations · 1,284 active parts</span><span>Demand synced <Check size={13} /></span></div>
    </div>
  );
}

function ProductionContent() {
  return (
    <div className="mini-app-content production-content">
      <div className="mini-app-title"><div><span className="app-kicker">SHOP FLOOR / WORK ORDER</span><h3>WO-24108 <span className="running-chip"><i /> IN PROGRESS</span></h3></div><span className="app-kicker">SHIFT A · 08:00–16:00</span></div>
      <div className="work-order-banner"><div><span>PRODUCT</span><strong>Servo housing · Rev C</strong><small>Due today, 3:30 PM · Customer order SO-1842</small></div><div className="work-order-progress"><strong>82%</strong><span>complete</span><i><b /></i></div></div>
      <div className="operation-list">
        <div className="operation-row complete"><span className="operation-index"><Check size={13} /></span><div><strong>Material verification</strong><span>Receiving · J. Rivera · 08:04</span></div><span className="operation-tag">COMPLETE</span></div>
        <div className="operation-row complete"><span className="operation-index"><Check size={13} /></span><div><strong>CNC turning · OP 10</strong><span>CNC Cell 02 · M. Chen · 09:18</span></div><span className="operation-tag">COMPLETE</span></div>
        <div className="operation-row current"><span className="operation-index">03</span><div><strong>Dimensional inspection</strong><span>Quality bench · In progress</span></div><span className="operation-tag">ACTIVE</span></div>
        <div className="operation-row"><span className="operation-index">04</span><div><strong>Final assembly</strong><span>Assembly 01 · 45 min planned</span></div></div>
      </div>
      <div className="traveler-footer"><span><Command size={13} /> Scan unit QR to continue</span><span>Last updated just now <Activity size={13} /></span></div>
    </div>
  );
}

function TraceabilityContent() {
  return (
    <div className="mini-app-content trace-content">
      <div className="mini-app-title"><div><span className="app-kicker">QUALITY / SERIAL RECORD</span><h3>Unit SRV-00842 <span className="verified-chip"><ShieldCheck size={12} /> VERIFIED</span></h3></div><button className="period-select" type="button">Export record <ArrowDownRight size={13} /></button></div>
      <div className="serial-summary">
        <div><span>PRODUCT</span><strong>Servo housing · SH-1000-C</strong></div><div><span>LOT</span><strong>LOT-2025-084</strong></div><div><span>STATUS</span><strong className="text-green">Ready to ship</strong></div>
      </div>
      <div className="trace-timeline">
        <div className="trace-event"><span className="trace-check"><Check size={12} /></span><div><strong>Material received and verified</strong><span>Heat lot HT-2741 · Mill certificate attached</span></div><time>OCT 17 · 09:42</time></div>
        <div className="trace-event"><span className="trace-check"><Check size={12} /></span><div><strong>Machining completed</strong><span>WO-24108 · CNC Cell 02 · M. Chen</span></div><time>OCT 20 · 14:16</time></div>
        <div className="trace-event"><span className="trace-check"><ShieldCheck size={12} /></span><div><strong>Nonconformance resolved</strong><span>NCR-2041 · one dimensional deviation contained and dispositioned</span></div><time>OCT 21 · 09:32</time></div>
        <div className="trace-event"><span className="trace-check"><Check size={12} /></span><div><strong>Inspection passed</strong><span>3 critical dimensions within tolerance</span></div><time>OCT 21 · 10:08</time></div>
        <div className="trace-event next"><span className="trace-check"><ArrowUpRight size={12} /></span><div><strong>Final assembly</strong><span>Assembly 01 · Scheduled for 11:30</span></div><time>NEXT</time></div>
      </div>
    </div>
  );
}

function DashboardMockup({ variant = 'overview' }) {
  const isOverview = variant === 'overview';
  const panels = {
    bom: <BomsContent />,
    inventory: <InventoryContent />,
    production: <ProductionContent />,
    traceability: <TraceabilityContent />,
  };

  return (
    <div
      className={`dashboard-window${isOverview ? ' dashboard-overview' : ` dashboard-${variant}`}`}
      role="group"
      aria-label="Illustrative manufacturing operations dashboard"
    >
      <div className="window-chrome">
        <div className="window-dots" aria-hidden="true"><i /><i /><i /></div>
        <div className="window-location"><span>app.orvion.example</span><span>/ {isOverview ? 'overview' : variant === 'bom' ? 'engineering / products' : variant === 'inventory' ? 'inventory / materials' : variant === 'production' ? 'production / work-orders' : 'quality / traceability'}</span></div>
        <div className="window-user"><span>ACME</span><i>AL</i></div>
      </div>
      {isOverview ? (
        <div className="overview-app">
          <aside className="app-sidebar">
            <div className="workspace-select"><span className="workspace-mark">N</span><span><strong>Northstar Works</strong><small>Workspace</small></span><ChevronDown size={12} /></div>
            <div className="app-search"><Search size={13} /><span>Search anything</span><kbd>⌘ K</kbd></div>
            <div className="sidebar-label">WORKSPACE</div>
            <div className="sidebar-links">{navigation.map(({ name, icon: Icon }, index) => (
              <a className={index === 0 ? 'selected' : ''} href={index === 1 ? '#production' : index === 2 ? '#inventory' : index === 3 ? '#quality' : '#suite'} key={name}><Icon size={15} />{name}{name === 'Work orders' && <b>8</b>}</a>
            ))}</div>
            <div className="sidebar-label sidebar-bottom-label">MANAGE</div>
            <Link className="sidebar-settings" to={ROUTES.infrastructure}><Settings2 size={15} />Settings</Link>
            <div className="sidebar-help"><CircleHelp size={14} /><span>Help centre</span><ArrowUpRight size={12} /></div>
          </aside>
          <div className="app-main"><OverviewContent /></div>
        </div>
      ) : (
        <div className="mini-app">{panels[variant] || panels.bom}</div>
      )}
    </div>
  );
}

export default DashboardMockup;
