export default function Dashboard({
  loading,
  ministers = [],
  queue = [],
  todayPrayerPackExists,
  todayPrayerPostCount,
  nextScheduledPost,
  birthdayOpportunities = [],
  busy,
  setActiveTab,
  generateAllUpcomingCampaigns,
  generateBirthdayCampaign,
  getMinisterName,
  getBirthdayColor,
  campaignAlreadyGenerated,
  styles,
}) {
  const card = styles?.card || {
    background: '#0f172a',
    border: '1px solid #24324a',
    borderRadius: 18,
    padding: 20,
    marginBottom: 18,
  }

  const actionButton = styles?.actionButton || {
    padding: '10px 14px',
    borderRadius: 12,
    border: 'none',
    background: '#7c3aed',
    color: '#fff',
    fontWeight: 800,
  }

  return (
    <div>
      <h2 style={{ color: '#f8fafc', marginBottom: 16 }}>Dashboard</h2>

      <div style={card}>
        <h3 style={{ marginTop: 0, marginBottom: 16, color: '#f1f5f9' }}>Launch Status</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
          {[
            { label: 'Core System', status: 'Stable' },
            { label: 'Weekly Planner', status: 'Ready' },
            { label: 'Birthday Campaigns', status: 'Ready' },
            { label: 'Prayer Engine', status: 'Ready' },
            { label: 'Queue System', status: 'Ready' },
            { label: 'Publishing Center', status: 'Monitor Only' },
            { label: 'Online Auto Publishing', status: 'Disabled' },
          ].map((item) => (
            <div key={item.label} style={{ background: '#0b1220', border: '1px solid #334155', borderRadius: 12, padding: '12px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
              <span style={{ color: '#cbd5e1', fontSize: 14 }}>{item.label}</span>
              <span style={{ fontWeight: 'bold', fontSize: 14, color: item.status === 'Disabled' ? '#f59e0b' : '#22c55e' }}>{item.status}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={card}>
        <h3 style={{ marginTop: 0, marginBottom: 14, color: '#f1f5f9' }}>How to Use This Dashboard</h3>
        <ol style={{ paddingLeft: 20, margin: 0, color: '#cbd5e1', fontSize: 14, lineHeight: 2 }}>
          <li>Add or review ministers in the <strong>Ministers</strong> tab.</li>
          <li>Prepare weekly sermons in the <strong>Weekly Planner</strong>.</li>
          <li>Generate your weekly plan from the <strong>Sunday Workflow</strong>.</li>
          <li>Monitor and manage posts in the <strong>Queue</strong>.</li>
          <li>Use <strong>Publishing Engine</strong> as a schedule monitor for now.</li>
          <li>Upload manually to TikTok and YouTube until full automation is ready.</li>
        </ol>
      </div>

      <div style={card} onClick={() => setActiveTab('ministers')}>
        <h3>Ministers</h3>
        <p>{loading ? 'Loading...' : `${ministers.length} ministers loaded`}</p>
      </div>

      <div style={card} onClick={() => setActiveTab('queue')}>
        <h3>Content Queue</h3>
        <p>{queue.length} saved posts</p>
      </div>

      <div style={card}>
        <h3>Prayer Pack Today</h3>
        <p>{todayPrayerPackExists ? 'Scheduled' : 'Not scheduled yet'}</p>
      </div>

      <div style={card}>
        <h3>Prayer Posts Today</h3>
        <p>{todayPrayerPostCount} posts scheduled today</p>
      </div>

      <div style={card}>
        <h3>Next Scheduled Post</h3>
        {nextScheduledPost ? (
          <>
            <p><strong>{nextScheduledPost.platform}</strong> — {nextScheduledPost.content_type}</p>
            <p>{new Date(nextScheduledPost.scheduled_at).toLocaleString()}</p>
          </>
        ) : (
          <p>No upcoming scheduled post.</p>
        )}
      </div>

      <div style={card}>
        <h3>Birthday Opportunities</h3>
        {birthdayOpportunities.length === 0 && <p>No upcoming birthdays detected.</p>}
        {birthdayOpportunities.length > 0 && (
          <button style={actionButton} disabled={busy} onClick={generateAllUpcomingCampaigns}>
            {busy ? 'Working...' : 'Generate All Upcoming Campaigns'}
          </button>
        )}
        {[...birthdayOpportunities].sort((a, b) => a.daysRemaining - b.daysRemaining).map((item, index) => (
          <div key={index} style={{ marginTop: 10, padding: 10, border: '1px solid #334155', borderRadius: 8 }}>
            <strong>{getMinisterName(item.minister)}</strong>
            <p style={{ color: getBirthdayColor(item.daysRemaining), fontWeight: 'bold' }}>
              {item.daysRemaining === 0 ? 'Birthday Today' : `${item.daysRemaining} Days Remaining`}
            </p>
            {campaignAlreadyGenerated(item.minister, item.daysRemaining) ? (
              <p style={{ color: '#22c55e', fontWeight: 'bold' }}>Campaign Generated & Scheduled</p>
            ) : (
              <button style={actionButton} disabled={busy} onClick={() => generateBirthdayCampaign(item.minister)}>
                {busy ? 'Working...' : 'Auto Schedule Campaign'}
              </button>
            )}
          </div>
        ))}
      </div>

      <div style={card} onClick={() => setActiveTab('birthdays')}><h3>Birthday Campaign Center</h3><p>Manage and generate birthday campaigns.</p></div>
      <div style={card} onClick={() => setActiveTab('publishing')}><h3>Publishing Center</h3><p>Schedule monitor only until next automation phase.</p></div>
      <div style={card} onClick={() => setActiveTab('monetization')}><h3>Monetization Dashboard</h3><p>View growth channels and next actions.</p></div>
    </div>
  )
}