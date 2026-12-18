'use client'

import { useState } from 'react'
import {
  Activity, Bell, ChevronDown, ChevronRight, CloudSun, Droplets, Gauge,
  Leaf, Lightbulb, MapPin, Menu, MoreHorizontal, Power, Search, Settings2,
  Sprout, Thermometer, Wind,
} from 'lucide-react'

const readings = [
  { time: '06:00', value: 42 }, { time: '07:00', value: 39 }, { time: '08:00', value: 36 },
  { time: '09:00', value: 34 }, { time: '10:00', value: 31 }, { time: '11:00', value: 28 },
  { time: '12:00', value: 30 }, { time: '13:00', value: 34 }, { time: '14:00', value: 38 },
  { time: '15:00', value: 41 }, { time: '16:00', value: 39 }, { time: '17:00', value: 36 },
]

function MoistureChart() {
  const points = readings.map((point, index) => `${index * 72},${100 - (point.value - 20) * 3.3}`).join(' ')
  return (
    <div className="chart-wrap" aria-label="Soil moisture trend from 6 AM to 5 PM, peaking at 42 percent">
      <div className="chart-y-labels"><span>50%</span><span>40%</span><span>30%</span><span>20%</span></div>
      <div className="chart-main">
        <div className="chart-grid"><i /><i /><i /><i /></div>
        <svg className="moisture-chart" viewBox="0 0 792 120" preserveAspectRatio="none" role="img" aria-label="Soil moisture line chart">
          <defs><linearGradient id="moistureFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#5c9b6c" stopOpacity=".2"/><stop offset="100%" stopColor="#5c9b6c" stopOpacity="0"/></linearGradient></defs>
          <polygon points={`0,120 ${points} 792,120`} fill="url(#moistureFill)" />
          <polyline points={points} fill="none" stroke="#487f59" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" strokeLinecap="round" />
          <circle cx="360" cy="73.6" r="4" fill="#fff" stroke="#487f59" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="chart-x-labels">{['6 AM', '8 AM', '10 AM', '12 PM', '2 PM', '4 PM'].map((label) => <span key={label}>{label}</span>)}</div>
      </div>
    </div>
  )
}

function MetricCard({ icon: Icon, label, value, unit, delta, tone, bar }: { icon: typeof Droplets; label: string; value: string; unit: string; delta: string; tone: string; bar: number }) {
  return (
    <article className="metric-card">
      <div className="metric-top"><span className={`metric-icon ${tone}`}><Icon size={17} strokeWidth={1.8} /></span><button className="icon-button subtle" aria-label={`More ${label} options`}><MoreHorizontal size={19} /></button></div>
      <p className="metric-label">{label}</p>
      <div className="metric-value">{value}<span>{unit}</span></div>
      <div className="metric-foot"><span className="metric-delta">{delta}</span><div className="mini-track"><i style={{ width: `${bar}%` }} /></div></div>
    </article>
  )
}

export default function FarmDashboard() {
  const [pumpOn, setPumpOn] = useState(false)
  const [period, setPeriod] = useState('Today')
  const [mobileNav, setMobileNav] = useState(false)

  return (
    <main className="dashboard-shell">
      <aside className={`sidebar ${mobileNav ? 'sidebar-open' : ''}`}>
        <a className="brand" href="#overview" aria-label="Fieldnote home"><span className="brand-mark"><Sprout size={20} /></span><span>fieldnote<span className="brand-dot">.</span></span></a>
        <div className="farm-switcher"><div className="farm-avatar">HF</div><div className="farm-info"><strong>Hawthorne Farm</strong><span>North field · 12.4 ha</span></div><ChevronDown size={15} /></div>
        <p className="nav-caption">WORKSPACE</p>
        <nav className="side-nav" aria-label="Main navigation">
          <a className="nav-item active" href="#overview"><Gauge size={17} />Overview</a>
          <a className="nav-item" href="#sensors"><Activity size={17} />Sensors<span className="nav-count">4</span></a>
          <a className="nav-item" href="#irrigation"><Droplets size={17} />Irrigation</a>
          <a className="nav-item" href="#insights"><Leaf size={17} />Insights</a>
        </nav>
        <div className="side-bottom">
          <div className="field-status"><span className="status-dot" /><div><strong>All systems normal</strong><small>Last sync · 2 min ago</small></div></div>
          <a className="nav-item" href="#settings"><Settings2 size={17} />Settings</a>
          <div className="profile"><div className="profile-avatar">JM</div><div><strong>Jordan Miller</strong><span>Farm manager</span></div><MoreHorizontal size={18} /></div>
        </div>
      </aside>

      <section className="main-content" id="overview">
        <header className="topbar">
          <button className="icon-button mobile-menu" onClick={() => setMobileNav(!mobileNav)} aria-label="Toggle navigation"><Menu size={20} /></button>
          <div className="breadcrumb"><span>Hawthorne Farm</span><ChevronRight size={14} /><strong>Overview</strong></div>
          <div className="top-actions"><span className="live-indicator"><i />Live updates</span><button className="icon-button notification-button" aria-label="Notifications"><Bell size={18} /><i /></button><div className="top-date">Tuesday, June 18</div></div>
        </header>

        <div className="page-content">
          <section className="welcome-row">
            <div><div className="eyebrow"><MapPin size={13} /> NORTH FIELD <span>·</span> ZONE 01</div><h1>Good morning, Jordan<span className="greeting-dot">.</span></h1><p className="welcome-subtitle">Here&apos;s what&apos;s happening across your fields today.</p></div>
            <button className="secondary-button"><span className="export-mark">↗</span> Export report</button>
          </section>

          <section className="metric-grid" id="sensors" aria-label="Current sensor readings">
            <MetricCard icon={Droplets} label="Soil moisture" value="34" unit="%" delta="+2.4% vs yesterday" tone="green" bar={68} />
            <MetricCard icon={Thermometer} label="Air temperature" value="24.8" unit="°C" delta="−1.2° vs yesterday" tone="amber" bar={52} />
            <MetricCard icon={Wind} label="Humidity" value="62" unit="%" delta="+4% vs yesterday" tone="blue" bar={62} />
            <MetricCard icon={Lightbulb} label="Light intensity" value="18.6" unit="klux" delta="Optimal for growth" tone="yellow" bar={78} />
          </section>

          <section className="content-grid">
            <article className="panel chart-panel">
              <div className="panel-heading"><div><div className="panel-title-row"><h2>Soil moisture</h2><span className="live-tag"><i />LIVE</span></div><p className="panel-description">Average across North Field · Sensor A1</p></div><div className="chart-controls"><button className="icon-button"><Search size={17} /></button><select aria-label="Chart time period" value={period} onChange={(event) => setPeriod(event.target.value)}><option>Today</option><option>7 days</option><option>30 days</option></select><button className="icon-button"><MoreHorizontal size={19} /></button></div></div>
              <div className="chart-summary"><strong>34<span>%</span></strong><span className="chart-change">↗ 2.4%</span><span className="summary-caption">compared to yesterday</span></div>
              <MoistureChart />
              <div className="chart-legend"><span><i className="legend-line" />Moisture level</span><span><i className="legend-dash" />Irrigation threshold <b>28%</b></span></div>
            </article>

            <article className="panel irrigation-panel" id="irrigation">
              <div className="panel-heading"><div><div className="panel-title-row"><h2>Irrigation</h2><span className={`status-pill ${pumpOn ? 'status-active' : ''}`}><i />{pumpOn ? 'Running' : 'Standby'}</span></div><p className="panel-description">North Field · Drip line A</p></div><button className="icon-button"><MoreHorizontal size={19} /></button></div>
              <div className="pump-visual"><div className={`pump-ring ${pumpOn ? 'pump-running' : ''}`}><div className="pump-center"><Droplets size={25} strokeWidth={1.6} /></div></div><div className="pump-copy"><strong>{pumpOn ? 'Irrigation active' : 'System ready'}</strong><span>{pumpOn ? 'Watering North Field' : 'Next cycle at 16:30'}</span></div></div>
              <div className="irrigation-stats"><div><span>Today&apos;s water</span><strong>{pumpOn ? '1,284' : '1,240'} <small>L</small></strong></div><div><span>Next scheduled</span><strong>4:30 <small>PM</small></strong></div></div>
              <button className={`pump-button ${pumpOn ? 'pump-button-on' : ''}`} onClick={() => setPumpOn(!pumpOn)}><Power size={16} />{pumpOn ? 'Stop irrigation' : 'Start irrigation'}<span className="demo-label">DEMO</span></button>
              <p className="safety-note">Demo control only · No hardware connected</p>
            </article>
          </section>

          <section className="bottom-grid" id="insights">
            <article className="panel zone-panel"><div className="panel-heading"><div><h2>Field conditions</h2><p className="panel-description">Sensor network overview</p></div><button className="text-link">View sensors <ChevronRight size={14} /></button></div><div className="zone-row"><span className="zone-icon"><Sprout size={17} /></span><div className="zone-name"><strong>North Field</strong><span>4 sensors · Updated 2m ago</span></div><div className="zone-moisture"><strong>34%</strong><span>Moisture</span></div><div className="zone-health"><i />Healthy</div><ChevronRight className="zone-chevron" size={17} /></div><div className="zone-row"><span className="zone-icon zone-icon-muted"><Sprout size={17} /></span><div className="zone-name"><strong>Greenhouse 02</strong><span>3 sensors · Updated 3m ago</span></div><div className="zone-moisture"><strong>48%</strong><span>Moisture</span></div><div className="zone-health"><i />Healthy</div><ChevronRight className="zone-chevron" size={17} /></div></article>
            <article className="insight-card"><div className="insight-top"><span className="insight-icon"><CloudSun size={18} /></span><span className="insight-label">FIELD INSIGHT</span><MoreHorizontal size={19} /></div><h3>Clear skies ahead</h3><p>No rain expected in the next 24 hours. Your North Field may need an extra watering cycle this afternoon.</p><div className="insight-footer"><span><Droplets size={14} /> Suggested at 4:30 PM</span><button aria-label="View insight"><ChevronRight size={16} /></button></div></article>
          </section>

          <footer className="page-footer"><span><span className="footer-mark"><Sprout size={13} /></span>Growing smarter, every day.</span><span>ESP32 node · Firmware v1.4.2 <i className="footer-separator">·</i> <span className="footer-online"><i /> Connected</span></span></footer>
        </div>
      </section>
    </main>
  )
}
