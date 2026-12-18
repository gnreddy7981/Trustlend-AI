import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  Wallet,
  FileText,
  ShieldCheck,
  BrainCircuit,
  Settings,
  Bell,
  Search,
  Clock,
  CheckCircle,
  ArrowUpRight,
  TrendingUp,
  Activity,
  Database,
  Blocks,
  Menu,
  LockKeyhole,
  X,
} from "lucide-react";

import "./App.css";

function Dashboard() {
  const dashboardStats = [
    {
      title: "Total Borrowers",
      value: "0",
      description: "Registered borrowers",
      icon: <Users />,
      color: "blue",
    },
    {
      title: "Total Loan Amount",
      value: "₹0",
      description: "Total disbursed amount",
      icon: <Wallet />,
      color: "green",
    },
    {
      title: "Pending Applications",
      value: "0",
      description: "Awaiting lender review",
      icon: <Clock />,
      color: "orange",
    },
    {
      title: "Approved Loans",
      value: "0",
      description: "Successfully approved",
      icon: <CheckCircle />,
      color: "purple",
    },
  ];

  const menuItems = [
    { name: "Dashboard", icon: <LayoutDashboard />, target: "dashboard-top" },
    { name: "Borrowers", icon: <Users />, target: "borrowers-overview" },
    { name: "Loan Applications", icon: <FileText />, target: "loan-applications" },
    { name: "AI Risk Analysis", icon: <BrainCircuit />, target: "risk-analysis" },
    { name: "Transactions", icon: <Wallet />, target: "loan-overview" },
    { name: "Blockchain Audit", icon: <ShieldCheck />, target: "platform-activity" },
  ];

  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [workspaceNotice, setWorkspaceNotice] = useState("");
  const searchResults = searchTerm.trim()
    ? menuItems.filter((item) => item.name.toLowerCase().includes(searchTerm.trim().toLowerCase()))
    : menuItems;

  function navigateToSection(item) {
    setActiveMenu(item.name);
    setMenuOpen(false);
    setSearchOpen(false);
    setSearchTerm("");
    document.getElementById(item.target)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function handleSearchKeyDown(event) {
    if (event.key === "Escape") {
      setSearchOpen(false);
    } else if (event.key === "Enter" && searchResults.length > 0) {
      event.preventDefault();
      navigateToSection(searchResults[0]);
    }
  }

  return (
    <div className="dashboard">
      {menuOpen && (
        <button
          className="sidebar-backdrop"
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside className={`sidebar ${menuOpen ? "open" : ""}`}>

        <div className="brand">
          <div className="brand-icon">
            <ShieldCheck size={25} />
          </div>

          <div>
            <h2>Trustlend<span> AI</span></h2>
            <small>SMART LENDING PLATFORM</small>
          </div>
        </div>

        <div className="profile-card">
          <div className="profile-avatar">T</div>
          <div>
            <h3>Welcome back!</h3>
            <p>Demo Workspace</p>
          </div>
        </div>

        <p className="menu-label">WORKSPACE</p>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <button
              type="button"
              key={item.name}
              className={activeMenu === item.name ? "nav-item active" : "nav-item"}
              aria-current={activeMenu === item.name ? "page" : undefined}
              onClick={() => navigateToSection(item)}
            >
              {item.icon}
              <span>{item.name}</span>
              {activeMenu === item.name && <span className="active-dot" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <p className="menu-label">PREFERENCES</p>

          <button
            type="button"
            className="nav-item"
            onClick={() => {
              setMenuOpen(false);
              setWorkspaceNotice("Settings will be available when account preferences are connected.");
            }}
          >
            <Settings />
            <span>Settings</span>
          </button>

          <div className="network-card">
            <div className="network-indicator" />
            <div>
              <strong>Network Status</strong>
              <p>Development Environment</p>
            </div>
          </div>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content" id="dashboard-top">

        {/* TOPBAR */}
        <header className="topbar">

          <div className="page-heading">
            <button
              className="mobile-menu"
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((isOpen) => !isOpen)}
            >
              <Menu />
            </button>

            <div>
              <h1>Dashboard Overview</h1>
              <p>Monitor your smart lending ecosystem.</p>
            </div>
          </div>

          <div className="topbar-actions">

            <div className="search-box">
              <Search size={17} />
              <input
                type="search"
                placeholder="Search workspace..."
                aria-label="Search workspace sections"
                aria-autocomplete="list"
                aria-expanded={searchOpen}
                aria-controls="workspace-search-results"
                value={searchTerm}
                onFocus={() => setSearchOpen(true)}
                onChange={(event) => {
                  setSearchTerm(event.target.value);
                  setSearchOpen(true);
                }}
                onKeyDown={handleSearchKeyDown}
              />
              <span>⌘ K</span>
              {searchOpen && (
                <div className="search-results" id="workspace-search-results" role="listbox" aria-label="Workspace sections">
                  {searchResults.length > 0 ? searchResults.map((item) => (
                    <button
                      type="button"
                      role="option"
                      aria-selected="false"
                      key={item.name}
                      onClick={() => navigateToSection(item)}
                    >
                      {item.icon}
                      <span>{item.name}</span>
                    </button>
                  )) : (
                    <p className="search-empty">No workspace sections match “{searchTerm}”.</p>
                  )}
                </div>
              )}
            </div>

            <div className="notifications-wrap">
              <button
                className="notification-btn"
                type="button"
                aria-label="Notifications"
                aria-expanded={notificationsOpen}
                onClick={() => setNotificationsOpen((isOpen) => !isOpen)}
              >
                <Bell size={19} />
              </button>
              {notificationsOpen && (
                <div className="notifications-popover" role="status">
                  <strong>Notifications</strong>
                  <p>You’re all caught up. New platform updates will appear here.</p>
                </div>
              )}
            </div>

            <button
              className="connect-wallet"
              type="button"
              onClick={() => setWorkspaceNotice("Wallet connection is not configured yet. No wallet was connected.")}
            >
              <Wallet size={17} />
              Connect Wallet
            </button>

          </div>

        </header>

        {/* WELCOME SECTION */}
        <section className="welcome-section" id="platform-overview">

          <div className="welcome-content">
            <span className="eyebrow">
              <span className="live-dot" />
              TRUSTLEND AI
            </span>

            <h2>
              Financial Trust,<br />
              Powered by <span>AI & Blockchain.</span>
            </h2>

            <p>
              Experience intelligent lending with transparent decisions,
              secure identities and tamper-proof financial records.
            </p>

            <button
              className="primary-button"
              type="button"
              onClick={() => navigateToSection(menuItems[3])}
            >
              Explore Platform
              <ArrowUpRight size={17} />
            </button>
          </div>

          <div className="welcome-visual">
            <div className="visual-circle circle-one" />
            <div className="visual-circle circle-two" />
            <div className="visual-center">
              <ShieldCheck size={65} />
            </div>
            <div className="floating-icon floating-one">
              <BrainCircuit />
            </div>
            <div className="floating-icon floating-two">
              <Blocks />
            </div>
            <div className="floating-icon floating-three">
              <LockKeyhole />
            </div>
          </div>

        </section>

        {/* STATISTICS */}
        <section className="stats-grid" id="borrowers-overview">

          {dashboardStats.map((stat) => (
            <div className="stat-card" key={stat.title}>

              <div className="stat-top">
                <div className={`stat-icon ${stat.color}`}>
                  {stat.icon}
                </div>

                <button
                  className="card-action"
                  type="button"
                  aria-label={`View ${stat.title} details`}
                  onClick={() => setWorkspaceNotice(
                    `${stat.title}: live metrics will appear when the backend is connected.`,
                  )}
                >
                  <ArrowUpRight size={17} />
                </button>
              </div>

              <p className="stat-title">{stat.title}</p>

              <h2>{stat.value}</h2>

              <div className="stat-description">
                <span className="stat-neutral">—</span>
                {stat.description}
              </div>

            </div>
          ))}

        </section>

        {/* ANALYTICS SECTION */}
        <section className="analytics-grid">

          {/* AI INSIGHTS */}
          <div className="panel ai-panel" id="ai-insights">

            <div className="panel-heading">
              <div>
                <span className="panel-tag">INTELLIGENCE</span>
                <h2>AI Insights</h2>
              </div>

              <div className="ai-icon">
                <BrainCircuit />
              </div>
            </div>

            <div className="ai-visual">
              <div className="ai-grid" />
              <div className="ai-orbit orbit-one" />
              <div className="ai-orbit orbit-two" />
              <BrainCircuit size={76} />
            </div>

            <h3>Your AI risk engine is getting ready.</h3>

            <p>
              Credit risk predictions and borrower insights
              will appear here when the ML service is connected.
            </p>

            <div className="panel-footer">
              <span className="status-pill">
                <span className="status-dot" />
                Model integration pending
              </span>

              <button
                className="card-action"
                type="button"
                aria-label="Go to AI risk analysis"
                onClick={() => navigateToSection(menuItems[3])}
              >
                <ArrowUpRight size={17} />
              </button>
            </div>

          </div>

          {/* LOAN OVERVIEW */}
          <div className="panel overview-panel" id="loan-overview">

            <div className="panel-heading">
              <div>
                <span className="panel-tag">FINANCIAL SUMMARY</span>
                <h2>Loan Overview</h2>
              </div>

              <button
                className="card-action"
                type="button"
                aria-label="Loan overview details"
                onClick={() => setWorkspaceNotice("Loan details will appear when the lending API is connected.")}
              >
                <ArrowUpRight size={17} />
              </button>
            </div>

            <div className="overview-value">
              <h2>₹0</h2>
              <span className="neutral-badge">No disbursements yet</span>
            </div>

            <p className="muted-text">Total loan amount disbursed</p>

            <div className="chart-area">
              <div className="chart-grid-lines">
                <span />
                <span />
                <span />
              </div>

              <svg viewBox="0 0 500 120" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3267ff" stopOpacity=".35" />
                    <stop offset="100%" stopColor="#3267ff" stopOpacity="0" />
                  </linearGradient>
                </defs>

                <path
                  d="M0 100 C50 95 70 75 110 82 S170 105 220 70 S290 85 330 52 S400 65 450 30 S480 45 500 20 L500 120 L0 120 Z"
                  fill="url(#chartGradient)"
                />

                <path
                  d="M0 100 C50 95 70 75 110 82 S170 105 220 70 S290 85 330 52 S400 65 450 30 S480 45 500 20"
                  fill="none"
                  stroke="#3975ff"
                  strokeWidth="3"
                />
              </svg>
            </div>

            <div className="chart-labels">
              <span>Week 1</span>
              <span>Week 2</span>
              <span>Week 3</span>
              <span>Week 4</span>
            </div>

            <div className="panel-footer">
              <span>Loan activity will appear here.</span>
              <TrendingUp size={18} />
            </div>

          </div>

          {/* RISK DISTRIBUTION */}
          <div className="panel risk-panel" id="risk-analysis">

            <div className="panel-heading">
              <div>
                <span className="panel-tag">AI ANALYTICS</span>
                <h2>Risk Distribution</h2>
              </div>

              <button
                className="card-action"
                type="button"
                aria-label="Risk distribution details"
                onClick={() => setWorkspaceNotice("Live risk details are unavailable until the AI risk service is connected.")}
              >
                <ArrowUpRight size={17} />
              </button>
            </div>

            <div className="risk-chart">
              <div className="risk-ring">
                <div className="risk-ring-inner">
                  <span>Borrowers</span>
                  <strong>0</strong>
                </div>
              </div>
            </div>

            <div className="risk-legend">
              <div><span className="legend-blue" /> Low Risk <b>0</b></div>
              <div><span className="legend-purple" /> Medium Risk <b>0</b></div>
              <div><span className="legend-gray" /> High Risk <b>0</b></div>
            </div>

          </div>

        </section>

        {/* LOWER SECTION */}
        <section className="lower-grid">

          {/* RECENT APPLICATIONS */}
          <div className="panel applications-panel" id="loan-applications">

            <div className="panel-heading">
              <div>
                <span className="panel-tag">LENDING ACTIVITY</span>
                <h2>Recent Loan Applications</h2>
              </div>

              <button
                className="view-all-btn"
                type="button"
                onClick={() => setWorkspaceNotice("All applications will be available when the backend API is connected.")}
              >
                View All <ArrowUpRight size={15} />
              </button>
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Borrower</th>
                    <th>Loan Amount</th>
                    <th>AI Risk</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td colSpan="4">
                      <div className="empty-state">
                        <div className="empty-icon">
                          <FileText size={27} />
                        </div>

                        <h3>No loan applications yet</h3>

                        <p>
                          New borrower applications will appear
                          here after submission.
                        </p>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

          </div>

          {/* PLATFORM ACTIVITY */}
          <div className="panel activity-panel" id="platform-activity">

            <div className="panel-heading">
              <div>
                <span className="panel-tag">SYSTEM MONITOR</span>
                <h2>Platform Activity</h2>
              </div>

              <Activity size={20} className="activity-heading-icon" />
            </div>

            <div className="activity-list">

              <div className="activity-item">
                <div className="activity-icon blue">
                  <ShieldCheck />
                </div>
                <div>
                  <h3>Digital Identity</h3>
                  <p>Wallet authentication</p>
                </div>
                <span className="development-status">In progress</span>
              </div>

              <div className="activity-item">
                <div className="activity-icon purple">
                  <BrainCircuit />
                </div>
                <div>
                  <h3>AI / ML Engine</h3>
                  <p>Credit risk prediction</p>
                </div>
                <span className="development-status">In progress</span>
              </div>

              <div className="activity-item">
                <div className="activity-icon green">
                  <Blocks />
                </div>
                <div>
                  <h3>Blockchain</h3>
                  <p>Smart contract ledger</p>
                </div>
                <span className="development-status">In progress</span>
              </div>

              <div className="activity-item">
                <div className="activity-icon orange">
                  <Database />
                </div>
                <div>
                  <h3>IPFS Storage</h3>
                  <p>Document management</p>
                </div>
                <span className="development-status">In progress</span>
              </div>

            </div>

          </div>

        </section>

        {/* FOOTER */}
        <footer className="footer">
          <p>© 2026 Trustlend AI. All rights reserved.</p>
          <span>AI-Powered Smart Lending Platform</span>
        </footer>

      </main>
      {workspaceNotice && (
        <div className="workspace-notice" role="status" aria-live="polite">
          <span>{workspaceNotice}</span>
          <button type="button" aria-label="Dismiss message" onClick={() => setWorkspaceNotice("")}>
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  );
}

export default Dashboard;