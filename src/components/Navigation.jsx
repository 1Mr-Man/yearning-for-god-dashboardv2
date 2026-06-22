// Mature grouped navigation for Yearning for God.
// Drop-in replacement for: src/components/Navigation.jsx
// Works with your current App.jsx because it accepts activeTab, setActiveTab, and styles.

import React from 'react'
import fallbackStyles from '../styles/styles'

export default function Navigation({ activeTab, setActiveTab, styles = fallbackStyles }) {
  const groups = [
    {
      title: 'Core',
      tabs: [
        { id: 'dashboard', label: 'Dashboard', icon: '🏠' },
        { id: 'queue', label: 'Posting Queue', icon: '📋' },
        { id: 'publishing', label: 'Publishing Engine', icon: '⚡' },
        { id: 'content-calendar', label: 'Content Calendar', icon: '📅' },
      ],
    },
    {
      title: 'Planning',
      tabs: [
        { id: 'sunday-workflow', label: 'Sunday Workflow', icon: '🕯️' },
        { id: 'weekly', label: 'Weekly Planner', icon: '📝' },
        { id: 'planner', label: 'Daily Planner', icon: '🎯' },
        { id: 'youtube-sermons', label: 'YouTube Sermons', icon: '🎥' },
        { id: 'campaign-planner', label: 'Campaign Planner', icon: '📣' },
      ],
    },
    {
      title: 'Engines',
      tabs: [
        { id: 'prayer', label: 'Prayer Engine', icon: '🙏' },
        { id: 'sermon', label: 'Sermon Engine', icon: '🕊️' },
        { id: 'birthdays', label: 'Birthday Campaigns', icon: '🎂' },
      ],
    },
    {
      title: 'Management',
      tabs: [
        { id: 'ministers', label: 'Ministers Catalog', icon: '👑' },
        { id: 'minister-updates', label: 'Minister Updates', icon: '🔄' },
        { id: 'social-accounts', label: 'Social Accounts', icon: '🔐' },
      ],
    },
    {
      title: 'Growth',
      tabs: [
        { id: 'analytics', label: 'Analytics', icon: '📊' },
        { id: 'growth-tracker', label: 'Growth Tracker', icon: '📈' },
        { id: 'monetization', label: 'Monetization', icon: '💰' },
      ],
    },
  ]

  const baseButton = styles.navButton || styles.button
  const activeButton = styles.activeNavButton || {}

  return (
    <div style={styles.navShell || styles.nav}>
      <div style={styles.studioBadgeRow}>
        <div style={styles.studioBrand}>
          <div style={styles.studioIcon}>🕯️</div>
          <div>
            <p style={styles.studioName}>Yearning for God Studio</p>
            <p style={styles.studioSub}>Premium Sermon Highlight Clipper, Transcript Extractor & Daily Calendar</p>
          </div>
        </div>
        <div style={styles.statusPill}>
          <span style={{ width: 9, height: 9, borderRadius: 999, background: '#10b981', display: 'inline-block' }} />
          Database Connected
        </div>
      </div>

      {groups.map((group) => (
        <section key={group.title} style={styles.navSection}>
          <p style={styles.navSectionTitle}>{group.title}</p>
          <div style={styles.navGrid}>
            {group.tabs.map((tab) => {
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  style={{ ...baseButton, ...(isActive ? activeButton : {}) }}
                >
                  <span style={styles.navIcon}>{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}