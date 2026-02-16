import React, { useState } from 'react';
import './App.css';

// ── Mock Data ──────────────────────────────────────────────

const emails = [
  { id: 1, sender: 'Sarah Chen', initials: 'SC', color: '#6366f1', subject: 'Q1 Product Roadmap — final review needed by EOD', time: '9:42 AM', unread: true },
  { id: 2, sender: 'David Park', initials: 'DP', color: '#22c55e', subject: 'Re: Series B deck — updated financials attached', time: '9:15 AM', unread: true },
  { id: 3, sender: 'Jessica Liu', initials: 'JL', color: '#f59e0b', subject: 'Customer onboarding flow — UX research findings', time: '8:50 AM', unread: false },
  { id: 4, sender: 'Marcus Johnson', initials: 'MJ', color: '#ef4444', subject: 'Infrastructure costs — AWS bill breakdown for Jan', time: '8:22 AM', unread: false },
  { id: 5, sender: 'Aisha Patel', initials: 'AP', color: '#a855f7', subject: 'Team offsite agenda — please add your topics', time: 'Yesterday', unread: false },
];

const slackMessages = [
  { id: 1, channel: '#engineering', icon: 'bg-blue', author: 'Alex R.', message: 'Deployed v2.4.1 to staging. All integration tests passing. Ready for QA review.', time: '2 min ago', replies: 4 },
  { id: 2, channel: '#design', icon: 'bg-purple', author: 'Maya T.', message: 'New component library is live in Figma. Please migrate existing screens this sprint.', time: '18 min ago', replies: 7 },
  { id: 3, channel: '#general', icon: 'bg-green', author: 'CEO Bot', message: 'Weekly all-hands moved to Thursday 3pm this week due to board meeting conflict.', time: '1 hr ago', replies: 12 },
  { id: 4, channel: '#product', icon: 'bg-orange', author: 'Priya K.', message: 'Customer interview insights doc updated — 3 new patterns identified for onboarding.', time: '2 hr ago', replies: 3 },
];

const calendarEvents = [
  { id: 1, time: '9:00', duration: '30m', title: 'Daily Standup', subtitle: 'Zoom · Engineering team', color: '#6366f1', now: false },
  { id: 2, time: '10:00', duration: '1h', title: 'Product Strategy Review', subtitle: 'Conf Room A · Sarah, David, you', color: '#22c55e', now: true },
  { id: 3, time: '12:00', duration: '30m', title: 'Lunch with Investors', subtitle: 'Restaurant TBD · David Park', color: '#f59e0b', now: false },
  { id: 4, time: '2:00', duration: '1h', title: 'Sprint Planning', subtitle: 'Zoom · Full team', color: '#a855f7', now: false },
  { id: 5, time: '4:30', duration: '30m', title: '1:1 with Manager', subtitle: 'Zoom · Jessica Liu', color: '#06b6d4', now: false },
];

const tasks = [
  { id: 1, title: 'Finalize API rate limiting design doc', status: 'in-progress', statusIcon: 'bg-blue', tag: 'Backend', tagColor: 'bg-blue', priority: 'dot-red', assignee: 'You · Due today' },
  { id: 2, title: 'Review PR #482 — auth token refresh logic', status: 'review', statusIcon: 'bg-orange', tag: 'Code Review', tagColor: 'bg-orange', priority: 'dot-orange', assignee: 'Alex R. · Due today' },
  { id: 3, title: 'Update onboarding flow copy per UX feedback', status: 'todo', statusIcon: 'bg-purple', tag: 'Frontend', tagColor: 'bg-purple', priority: 'dot-orange', assignee: 'You · Due Wed' },
  { id: 4, title: 'Investigate Sentry error spike on /checkout', status: 'in-progress', statusIcon: 'bg-red', tag: 'Bug', tagColor: 'bg-red', priority: 'dot-red', assignee: 'Marcus J. · Due today' },
  { id: 5, title: 'Write integration tests for payments module', status: 'todo', statusIcon: 'bg-green', tag: 'Testing', tagColor: 'bg-green', priority: 'dot-blue', assignee: 'You · Due Thu' },
];

const timeTracking = [
  { label: 'Deep Work', hours: 3.5, max: 8, color: '#6366f1' },
  { label: 'Meetings', hours: 2.0, max: 8, color: '#f59e0b' },
  { label: 'Code Review', hours: 1.5, max: 8, color: '#22c55e' },
  { label: 'Admin', hours: 0.5, max: 8, color: '#8b8fa3' },
];

const announcements = [
  { id: 1, tag: 'Company', tagColor: 'bg-blue', title: 'Series B Funding Closed', body: 'We\'re thrilled to announce our $42M Series B led by Sequoia. This fuels our next phase of growth across product and engineering.', date: 'Feb 14, 2026' },
  { id: 2, tag: 'Engineering', tagColor: 'bg-green', title: 'New CI/CD Pipeline Live', body: 'Migration to GitHub Actions is complete. Build times reduced by 60%. See #engineering for migration guide.', date: 'Feb 13, 2026' },
  { id: 3, tag: 'People', tagColor: 'bg-purple', title: 'Team Offsite — March 10-12', body: 'Annual team offsite in Austin, TX. Travel booking links have been sent via email. RSVP by Feb 28.', date: 'Feb 12, 2026' },
];

// ── Helper ─────────────────────────────────────────────────

const statusIcons = {
  'in-progress': '\u25B6',
  'review': '\u25CF',
  'todo': '\u25CB',
};

// ── Component ──────────────────────────────────────────────

function App() {
  const [chatInput, setChatInput] = useState('');
  const [searchInput, setSearchInput] = useState('');

  const today = new Date();
  const dateStr = today.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const hour = today.getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="dashboard">
      {/* ── Header ── */}
      <header className="dashboard-header">
        <div className="header-inner">
          <div className="header-left">
            <div className="logo-mark">N</div>
            <div>
              <div className="header-title">Nexus</div>
              <div className="header-subtitle">AI Command Center</div>
            </div>
          </div>

          <div className="header-center">
            <div className="search-bar">
              <span className="search-icon">{'\u2315'}</span>
              <input
                type="text"
                placeholder="Search emails, messages, tasks..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
              />
              <span className="search-shortcut">{'\u2318'}K</span>
            </div>
          </div>

          <div className="header-right">
            <span className="header-date">{dateStr}</span>
            <div className="avatar">MR</div>
          </div>
        </div>
      </header>

      {/* ── Main ── */}
      <main className="dashboard-main">
        {/* Greeting */}
        <div className="greeting-section">
          <h1 className="greeting-text">{greeting}, Malek</h1>
          <p className="greeting-sub">Here's what needs your attention today.</p>
        </div>

        {/* Stat Chips */}
        <div className="stat-chips">
          <div className="stat-chip">
            <span className="chip-dot dot-blue"></span>
            <span className="chip-count">5</span> unread emails
          </div>
          <div className="stat-chip">
            <span className="chip-dot dot-green"></span>
            <span className="chip-count">3</span> tasks due today
          </div>
          <div className="stat-chip">
            <span className="chip-dot dot-purple"></span>
            <span className="chip-count">5</span> meetings today
          </div>
          <div className="stat-chip">
            <span className="chip-dot dot-orange"></span>
            <span className="chip-count">26</span> Slack mentions
          </div>
        </div>

        {/* Grid */}
        <div className="dashboard-grid">
          {/* ── Email Card ── */}
          <div className="card">
            <div className="card-header">
              <div className="card-header-left">
                <div className="card-icon bg-blue">{'\u2709'}</div>
                <span className="card-title">Inbox</span>
              </div>
              <span className="card-badge bg-blue">2 new</span>
            </div>
            <div className="card-body">
              {emails.map((e) => (
                <div key={e.id} className={`email-item ${e.unread ? 'email-unread' : ''}`}>
                  {e.unread && <span className="unread-dot"></span>}
                  <div className="email-avatar" style={{ background: e.color }}>{e.initials}</div>
                  <div className="email-content">
                    <div className="email-top">
                      <span className="email-sender">{e.sender}</span>
                      <span className="email-time">{e.time}</span>
                    </div>
                    <div className="email-subject">{e.subject}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Calendar Card ── */}
          <div className="card">
            <div className="card-header">
              <div className="card-header-left">
                <div className="card-icon bg-green">{'\u{1F4C5}'}</div>
                <span className="card-title">Today's Schedule</span>
              </div>
              <span className="card-badge bg-green">5 events</span>
            </div>
            <div className="card-body">
              {calendarEvents.map((ev) => (
                <div key={ev.id} className="calendar-item">
                  <div className="cal-time-col">
                    <div className="cal-time">{ev.time}</div>
                    <div className="cal-duration">{ev.duration}</div>
                  </div>
                  <div className="cal-bar" style={{ background: ev.color }}></div>
                  <div className="cal-details">
                    <div className="cal-title">
                      {ev.title}
                      {ev.now && <span className="cal-now-badge">Now</span>}
                    </div>
                    <div className="cal-subtitle">{ev.subtitle}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Time Tracking Card ── */}
          <div className="card">
            <div className="card-header">
              <div className="card-header-left">
                <div className="card-icon bg-cyan">{'\u23F1'}</div>
                <span className="card-title">Time Today</span>
              </div>
            </div>
            <div className="card-body">
              <div className="time-section">
                <div className="time-label">Breakdown</div>
                {timeTracking.map((t, i) => (
                  <div key={i} className="time-bar-wrap">
                    <span className="time-bar-label">{t.label}</span>
                    <div className="time-bar-track">
                      <div
                        className="time-bar-fill"
                        style={{ width: `${(t.hours / t.max) * 100}%`, background: t.color }}
                      ></div>
                    </div>
                    <span className="time-bar-value">{t.hours}h</span>
                  </div>
                ))}
              </div>
              <div className="time-total">
                <span className="time-total-value">7.5</span>
                <span className="time-total-unit">hrs tracked</span>
                <span className="time-total-change">{'\u2191'} 12% vs avg</span>
              </div>
            </div>
          </div>

          {/* ── Slack Card ── */}
          <div className="card">
            <div className="card-header">
              <div className="card-header-left">
                <div className="card-icon bg-purple">{'\u{1F4AC}'}</div>
                <span className="card-title">Slack</span>
              </div>
              <span className="card-badge bg-purple">4 channels</span>
            </div>
            <div className="card-body">
              {slackMessages.map((s) => (
                <div key={s.id} className="slack-item">
                  <div className={`slack-channel-icon ${s.icon}`}>#</div>
                  <div className="slack-content">
                    <div className="slack-channel">{s.channel}</div>
                    <div className="slack-message">
                      <span className="slack-author">{s.author}: </span>{s.message}
                    </div>
                    <div className="slack-meta">{s.time} · {s.replies} replies</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Tasks Card ── */}
          <div className="card">
            <div className="card-header">
              <div className="card-header-left">
                <div className="card-icon bg-orange">{'\u2611'}</div>
                <span className="card-title">Tasks</span>
              </div>
              <span className="card-badge bg-orange">3 due today</span>
            </div>
            <div className="card-body">
              {tasks.map((t) => (
                <div key={t.id} className="task-item">
                  <div className={`task-status-icon ${t.statusIcon}`}>
                    {statusIcons[t.status]}
                  </div>
                  <div className="task-content">
                    <div className="task-title">{t.title}</div>
                    <div className="task-meta">
                      <span className={`task-tag ${t.tagColor}`}>{t.tag}</span>
                      <span className="task-assignee">{t.assignee}</span>
                    </div>
                  </div>
                  <div className={`task-priority ${t.priority}`}></div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Announcements Card ── */}
          <div className="card">
            <div className="card-header">
              <div className="card-header-left">
                <div className="card-icon bg-red">{'\u{1F4E2}'}</div>
                <span className="card-title">Announcements</span>
              </div>
            </div>
            <div className="card-body">
              {announcements.map((a) => (
                <div key={a.id} className="announcement-item">
                  <span className={`announcement-tag ${a.tagColor}`}>{a.tag}</span>
                  <div className="announcement-title">{a.title}</div>
                  <div className="announcement-body">{a.body}</div>
                  <div className="announcement-date">{a.date}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* ── Floating AI Chat Bar ── */}
      <div className="ai-chat-bar">
        <div className="ai-chat-inner">
          <span className="ai-sparkle">{'\u2728'}</span>
          <input
            type="text"
            placeholder="Ask Nexus anything — summarize emails, find tasks, check schedule..."
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                setChatInput('');
              }
            }}
          />
          <button
            className="ai-send-btn"
            onClick={() => setChatInput('')}
            aria-label="Send"
          >
            {'\u2191'}
          </button>
        </div>
        <div className="ai-chat-hint">
          Powered by AI · Ask about your emails, schedule, tasks, or anything else
        </div>
      </div>
    </div>
  );
}

export default App;
