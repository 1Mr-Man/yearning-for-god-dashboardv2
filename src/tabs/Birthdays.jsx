export default function Birthdays({
  birthdayOpportunities,
  campaignAlreadyGenerated,
  busy,
  generateAllUpcomingCampaigns,
  getBirthdayColor,
  getMinisterName,
  getMinisterMinistry,
  generateBirthdayCampaign,
  styles,
}) {
  return (
    <div>
      <h2>🎂 Birthday Campaign Center</h2>
      <p>Manage automated birthday campaigns for every minister.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12, marginBottom: 15 }}>
        <div style={styles.missionCard}>
          <div style={styles.missionIcon}>🎂</div>
          <div style={styles.missionLabel}>Total Opportunities</div>
          <div style={{ ...styles.missionValue, color: '#f59e0b' }}>{birthdayOpportunities.length}</div>
          <div style={styles.missionSub}>within next 30 days</div>
        </div>
        <div style={styles.missionCard}>
          <div style={styles.missionIcon}>✅</div>
          <div style={styles.missionLabel}>Campaigns Generated</div>
          <div style={{ ...styles.missionValue, color: '#22c55e' }}>
            {birthdayOpportunities.filter((item) => campaignAlreadyGenerated(item.minister, item.daysRemaining)).length}
          </div>
          <div style={styles.missionSub}>already scheduled</div>
        </div>
        <div style={styles.missionCard}>
          <div style={styles.missionIcon}>⏳</div>
          <div style={styles.missionLabel}>Pending</div>
          <div style={{ ...styles.missionValue, color: '#ef4444' }}>
            {birthdayOpportunities.filter((item) => !campaignAlreadyGenerated(item.minister, item.daysRemaining)).length}
          </div>
          <div style={styles.missionSub}>not yet generated</div>
        </div>
      </div>

      {birthdayOpportunities.length > 0 && (
        <button
          style={{ ...styles.actionButton, background: busy ? '#334155' : '#16a34a', color: 'white' }}
          disabled={busy}
          onClick={generateAllUpcomingCampaigns}
        >
          {busy ? '⏳ Working...' : '🗓 Generate All Upcoming Campaigns'}
        </button>
      )}

      {birthdayOpportunities.length === 0 && (
        <div style={styles.card}>
          <p style={{ color: '#94a3b8', textAlign: 'center', padding: '20px 0' }}>
            No upcoming birthdays detected in the next 30 days.<br />
            <span style={{ fontSize: 13, color: '#64748b' }}>Make sure ministers have birthday dates saved in their profiles.</span>
          </p>
        </div>
      )}

      {birthdayOpportunities.length > 0 && (
        <div style={{ marginTop: 20 }}>
          <h3 style={{ color: '#f1f5f9', marginBottom: 12 }}>Upcoming Birthdays</h3>
          {[...birthdayOpportunities].sort((a, b) => a.daysRemaining - b.daysRemaining).map((item, index) => {
            const alreadyDone = campaignAlreadyGenerated(item.minister, item.daysRemaining)
            return (
              <div key={index} style={{ ...styles.card, borderLeft: `4px solid ${getBirthdayColor(item.daysRemaining)}`, marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10 }}>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ margin: '0 0 6px', color: '#f1f5f9' }}>{getMinisterName(item.minister)}</h3>
                    <p style={{ margin: '0 0 4px', color: '#94a3b8', fontSize: 13 }}>{getMinisterMinistry(item.minister)}</p>
                    <p style={{ margin: '0 0 8px', fontWeight: 'bold', color: getBirthdayColor(item.daysRemaining), fontSize: 15 }}>
                      {item.daysRemaining === 0 ? '🎉 Birthday Today!' : `⏳ ${item.daysRemaining} day${item.daysRemaining !== 1 ? 's' : ''} remaining`}
                    </p>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: alreadyDone ? '#14532d' : '#1a0a0a', border: `1px solid ${alreadyDone ? '#166534' : '#450a0a'}`, borderRadius: 20, padding: '3px 12px' }}>
                      <span style={{ fontSize: 13, fontWeight: 'bold', color: alreadyDone ? '#22c55e' : '#fca5a5' }}>
                        {alreadyDone ? '✅ Campaign Scheduled' : '⚠️ Not Generated'}
                      </span>
                    </div>
                  </div>
                  {!alreadyDone && (
                    <button
                      style={{ ...styles.smallButton, background: busy ? '#334155' : '#1d4ed8', color: busy ? '#64748b' : 'white', whiteSpace: 'nowrap' }}
                      disabled={busy}
                      onClick={() => generateBirthdayCampaign(item.minister)}
                    >
                      {busy ? '⏳ Working...' : '🗓 Generate Campaign'}
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}