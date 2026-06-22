export default function Publishing({
  nextPostCountdown,
  nextPosts,
  lastPublishedPost,
  sessionPublishedCount,
  duePostsCount,
  publishingStats,
  autoPublishEnabled,
  setAutoPublishEnabled,
  publishingPaused,
  setPublishingPaused,
  publishingTimezone,
  publishingInterval,
  setPublishingInterval,
  publisherDebug,
  publisherLog,
  setPublisherLog,
  todayTimeline,
  busy,
  savePublishingSettings,
  checkDuePostsNow,
  refreshDuePostsCount,
  publishNextPostNow,
  publishAllDuePostsNow,
  clearOldDuePosts,
  markNextPostFailed,
  retryFailedPosts,
  styles,
}) {
  return (
    <div>
      <h2>📡 Publishing Center v3 — Mission Control</h2>
      <p>Real-time publishing monitor and automation command hub.</p>
      <div style={styles.missionGrid}>
        <div style={styles.missionCard}>
          <div style={styles.missionIcon}>⏰</div>
          <div style={styles.missionLabel}>Next Post In</div>
          <div style={{ ...styles.missionValue, color: nextPostCountdown === 'Due now' ? '#22c55e' : nextPostCountdown === 'No upcoming posts' ? '#94a3b8' : '#f59e0b' }}>{nextPostCountdown || '—'}</div>
          {nextPosts.length > 0 && <div style={styles.missionSub}>{nextPosts[0].platform} — {nextPosts[0].content_type}</div>}
        </div>
        <div style={styles.missionCard}>
          <div style={styles.missionIcon}>✅</div>
          <div style={styles.missionLabel}>Last Published</div>
          {lastPublishedPost ? (<><div style={{ ...styles.missionValue, fontSize: 16 }}>{lastPublishedPost.platform} — {lastPublishedPost.content_type}</div><div style={styles.missionSub}>{new Date(lastPublishedPost.last_auto_published_at || lastPublishedPost.published_at || lastPublishedPost.updated_at).toLocaleString()}</div><div style={styles.missionSub}>{lastPublishedPost.minister_name}</div></>) : (<div style={{ ...styles.missionValue, color: '#94a3b8', fontSize: 15 }}>No published posts yet</div>)}
        </div>
        <div style={styles.missionCard}>
          <div style={styles.missionIcon}>🚀</div>
          <div style={styles.missionLabel}>This Session</div>
          <div style={{ ...styles.missionValue, color: '#22c55e' }}>{sessionPublishedCount}</div>
          <div style={styles.missionSub}>posts published</div>
        </div>
        <div style={styles.missionCard}>
          <div style={styles.missionIcon}>🔔</div>
          <div style={styles.missionLabel}>Due Now</div>
          <div style={{ ...styles.missionValue, color: duePostsCount > 0 ? '#ef4444' : '#22c55e' }}>{duePostsCount}</div>
          <div style={styles.missionSub}>{duePostsCount === 1 ? 'post overdue' : duePostsCount > 1 ? 'posts overdue' : 'all clear'}</div>
          <button style={{ ...styles.smallButton, marginTop: 8, width: '100%' }} onClick={async () => { await checkDuePostsNow(); await refreshDuePostsCount() }}>Refresh</button>
        </div>
      </div>
      <div style={styles.statsBar}>
        <div style={styles.statPill}><span style={{ color: '#94a3b8' }}>Waiting</span><strong style={{ color: '#f59e0b', marginLeft: 8 }}>{publishingStats.waiting}</strong></div>
        <div style={styles.statPill}><span style={{ color: '#94a3b8' }}>Today Scheduled</span><strong style={{ color: '#3b82f6', marginLeft: 8 }}>{publishingStats.publishingToday}</strong></div>
        <div style={styles.statPill}><span style={{ color: '#94a3b8' }}>Published Today</span><strong style={{ color: '#22c55e', marginLeft: 8 }}>{publishingStats.publishedToday}</strong></div>
        <div style={styles.statPill}><span style={{ color: '#94a3b8' }}>Failed</span><strong style={{ color: '#ef4444', marginLeft: 8 }}>{publishingStats.failed}</strong></div>
      </div>
      <div style={styles.card}>
        <h3>⚙️ Publishing Settings</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <div><span>Auto Publishing: </span><strong style={{ color: autoPublishEnabled ? '#22c55e' : '#94a3b8' }}>{autoPublishEnabled ? '✅ ON' : '⭕ OFF'}</strong></div>
          <div><span>Status: </span><strong style={{ color: publishingPaused ? '#ef4444' : '#22c55e' }}>{publishingPaused ? '⏰ Paused' : '▶️ Active'}</strong></div>
          <div><span>Timezone: </span><strong style={{ color: '#94a3b8' }}>{publishingTimezone}</strong></div>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 16 }}>
          <button style={styles.button} onClick={async () => { const newValue = !autoPublishEnabled; setAutoPublishEnabled(newValue); await savePublishingSettings({ autoPublishEnabled: newValue }) }}>{autoPublishEnabled ? '⭕ Turn OFF Auto Publishing' : '✅ Turn ON Auto Publishing'}</button>
          <button style={styles.button} onClick={async () => { const newValue = !publishingPaused; setPublishingPaused(newValue); await savePublishingSettings({ publishingPaused: newValue }) }}>{publishingPaused ? '▶️ Resume Publishing' : '⏰ Pause Publishing'}</button>
        </div>
        <div style={{ marginTop: 16 }}>
          <label>Posting Interval</label>
          <select value={publishingInterval} onChange={async (e) => { const newValue = Number(e.target.value); setPublishingInterval(newValue); await savePublishingSettings({ publishingInterval: newValue }) }} style={styles.search}>
            <option value={20}>20 Minutes</option>
            <option value={30}>30 Minutes</option>
            <option value={40}>40 Minutes</option>
          </select>
          <p style={{ color: '#eab308', fontSize: 13 }}>Auto publisher checks every 10 seconds (test mode). Actual posting respects the selected interval.</p>
        </div>
      </div>
      <div style={styles.card}>
        <h3>🚨 Emergency Controls</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button style={styles.actionButton} disabled={busy} onClick={publishNextPostNow}>{busy ? 'Working...' : '▶️ Publish Next Post Now'}</button>
          <button style={styles.actionButton} disabled={busy} onClick={publishAllDuePostsNow}>{busy ? 'Working...' : '⚡ Publish All Due Posts Now'}</button>
          <button style={styles.actionButton} disabled={busy} onClick={clearOldDuePosts}>{busy ? 'Working...' : '🗑️ Clear Old Due Posts (Mark Failed)'}</button>
          <button style={styles.actionButton} disabled={busy} onClick={markNextPostFailed}>{busy ? 'Working...' : '❌ Mark Next Post Failed'}</button>
          <button style={styles.actionButton} disabled={busy} onClick={retryFailedPosts}>{busy ? 'Working...' : '🔄 Retry Failed Posts'}</button>
          <button style={styles.actionButton} onClick={async () => { await checkDuePostsNow(); await refreshDuePostsCount() }}>🔍 Check Due Posts Now</button>
        </div>
        {publisherDebug && <p style={{ marginTop: 10, color: '#94a3b8', fontFamily: 'monospace', fontSize: 13 }}>{publisherDebug}</p>}
      </div>
      <div style={styles.card}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <h3 style={{ margin: 0 }}>📋 Auto Publisher Activity Log</h3>
          {publisherLog.length > 0 && <button style={{ ...styles.smallButton, background: '#334155', color: '#94a3b8' }} onClick={() => setPublisherLog([])}>Clear Log</button>}
        </div>
        <div style={{ maxHeight: 240, overflowY: 'auto', background: '#0f172a', borderRadius: 8, padding: 12 }}>
          {publisherLog.length === 0 ? (<p style={{ color: '#475569', fontFamily: 'monospace', fontSize: 13, margin: 0 }}>Waiting for activity...</p>) : (publisherLog.map((log, index) => (<p key={index} style={{ margin: '3px 0', fontSize: 13, fontFamily: 'monospace', color: '#94a3b8' }}>{log}</p>)))}
        </div>
      </div>
      <div style={styles.card}>
        <h3>🕐 Today's Publishing Timeline</h3>
        {todayTimeline.length === 0 ? (<p>No posts scheduled today.</p>) : (todayTimeline.map((post) => (
          <div key={post.id} style={{ ...styles.calendarItem, borderLeft: `3px solid ${post.status === 'published' ? '#22c55e' : post.status === 'failed' ? '#ef4444' : '#3b82f6'}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong>{new Date(post.scheduled_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</strong>
              <span style={{ fontSize: 12, fontWeight: 'bold', padding: '2px 8px', borderRadius: 12, background: post.status === 'published' ? '#14532d' : post.status === 'failed' ? '#450a0a' : '#1e3a5f', color: post.status === 'published' ? '#22c55e' : post.status === 'failed' ? '#ef4444' : '#60a5fa' }}>{post.status}</span>
            </div>
            <p style={{ margin: '4px 0 0', color: '#94a3b8', fontSize: 13 }}>{post.platform} — {post.content_type}</p>
          </div>
        )))}
      </div>
      <div style={styles.card}>
        <h3>⏰ Up Next (5 Scheduled)</h3>
        {nextPosts.length === 0 ? (<p>No upcoming scheduled posts.</p>) : (nextPosts.map((p, i) => (
          <div key={p.id} style={{ ...styles.calendarItem, borderLeft: i === 0 ? '3px solid #f59e0b' : '3px solid #334155' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <strong style={{ color: i === 0 ? '#f59e0b' : 'white' }}>{i === 0 ? '▶ ' : ''}{new Date(p.scheduled_at).toLocaleString()}</strong>
            </div>
            <p style={{ margin: '4px 0 0', color: '#94a3b8', fontSize: 13 }}>{p.platform} — {p.content_type}</p>
            {p.minister_name && <p style={{ margin: '2px 0 0', color: '#64748b', fontSize: 12 }}>{p.minister_name}</p>}
          </div>
        )))}
      </div>
    </div>
  )
}