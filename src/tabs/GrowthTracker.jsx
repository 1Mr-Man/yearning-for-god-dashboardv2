export default function GrowthTracker({
  performanceForm,
  setPerformanceForm,
  queue,
  savePostPerformance,
  savingPerformance,
  performanceStats,
  styles,
}) {
  return (
    <div>
      <h2>📈 Growth Tracker v1</h2>
      <p style={{ color: '#94a3b8', marginBottom: 20 }}>Manually record post performance after publishing. Read-only insights from your saved data — no auto-posting, no platform APIs.</p>

      <div style={{ ...styles.card, borderLeft: '4px solid #3b82f6' }}>
        <h3 style={{ marginTop: 0, color: '#f1f5f9' }}>Record Post Performance</h3>

        <div style={{ marginBottom: 12 }}>
          <label style={{ display: 'block', marginBottom: 6, color: '#cbd5e1', fontSize: 13, fontWeight: 'bold' }}>Select a Published Post</label>
          <select
            value={performanceForm.content_queue_id}
            onChange={(e) => setPerformanceForm({ ...performanceForm, content_queue_id: e.target.value })}
            style={{ ...styles.search, marginBottom: 0, background: '#0f172a', color: '#f1f5f9', border: '1px solid #334155' }}
          >
            <option value="">— Choose a published post —</option>
            {queue.filter((q) => q.status === 'published').slice(0, 200).map((p) => {
              const publishedDate = p.published_at || p.last_auto_published_at || p.updated_at
              const dateLabel = publishedDate ? new Date(publishedDate).toLocaleDateString() : 'Unknown date'
              const preview = (p.content_text || '').slice(0, 60).replace(/\n/g, ' ')
              return (
                <option key={p.id} value={p.id}>
                  #{p.id} · {p.platform || 'N/A'} · {p.content_type || 'N/A'} · {dateLabel} — {preview}
                </option>
              )
            })}
          </select>
          <p style={{ margin: '6px 0 0', color: '#64748b', fontSize: 12 }}>
            {queue.filter((q) => q.status === 'published').length} published post(s) available
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12, marginBottom: 12 }}>
          {[
            { key: 'views', label: 'Views', icon: '👁️' },
            { key: 'likes', label: 'Likes', icon: '❤️' },
            { key: 'comments', label: 'Comments', icon: '💬' },
            { key: 'shares', label: 'Shares', icon: '🔁' },
            { key: 'saves', label: 'Saves', icon: '🔖' },
            { key: 'followers_gained', label: 'Followers Gained', icon: '👥' },
          ].map((field) => (
            <div key={field.key}>
              <label style={{ display: 'block', marginBottom: 6, color: '#cbd5e1', fontSize: 13 }}>{field.icon} {field.label}</label>
              <input
                type="number"
                min="0"
                value={performanceForm[field.key]}
                onChange={(e) => setPerformanceForm({ ...performanceForm, [field.key]: e.target.value })}
                placeholder="0"
                style={{ width: '100%', padding: 10, borderRadius: 8, fontSize: 14, background: '#0f172a', color: '#f1f5f9', border: '1px solid #334155' }}
              />
            </div>
          ))}
        </div>

        <div style={{ marginBottom: 12 }}>
          <label style={{ display: 'block', marginBottom: 6, color: '#cbd5e1', fontSize: 13 }}>📝 Notes (optional)</label>
          <textarea
            value={performanceForm.notes}
            onChange={(e) => setPerformanceForm({ ...performanceForm, notes: e.target.value })}
            placeholder="What worked well? What didn't? Any observations?"
            style={{ width: '100%', minHeight: 80, padding: 10, borderRadius: 8, fontSize: 14, background: '#0f172a', color: '#f1f5f9', border: '1px solid #334155' }}
          />
        </div>

        <button
          onClick={savePostPerformance}
          disabled={savingPerformance}
          style={{ ...styles.actionButton, background: '#22c55e', color: '#0f172a', cursor: savingPerformance ? 'not-allowed' : 'pointer', opacity: savingPerformance ? 0.6 : 1 }}
        >
          {savingPerformance ? 'Saving...' : '💾 Save Performance'}
        </button>
      </div>

      <h3 style={{ marginTop: 24, marginBottom: 12, color: '#f1f5f9' }}>📊 All-Time Totals</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 12, marginBottom: 20 }}>
        {[
          { label: 'Total Views', value: performanceStats.totalViews, color: '#3b82f6', icon: '👁️' },
          { label: 'Total Likes', value: performanceStats.totalLikes, color: '#ef4444', icon: '❤️' },
          { label: 'Total Comments', value: performanceStats.totalComments, color: '#a855f7', icon: '💬' },
          { label: 'Total Shares', value: performanceStats.totalShares, color: '#06b6d4', icon: '🔁' },
          { label: 'Total Saves', value: performanceStats.totalSaves, color: '#eab308', icon: '🔖' },
          { label: 'Followers Gained', value: performanceStats.followersGained, color: '#22c55e', icon: '👥' },
        ].map((card) => (
          <div key={card.label} style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 14, padding: 16, borderLeft: `4px solid ${card.color}` }}>
            <p style={{ margin: '0 0 6px', fontSize: 11, color: '#64748b', textTransform: 'uppercase', letterSpacing: 1 }}>{card.icon} {card.label}</p>
            <p style={{ margin: 0, fontSize: 26, fontWeight: 'bold', color: card.color }}>{(card.value || 0).toLocaleString()}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 14 }}>
        <div style={styles.card}>
          <h3 style={{ marginTop: 0, color: '#f1f5f9' }}>📡 Platform Performance</h3>
          {Object.keys(performanceStats.platformPerformance).length === 0 ? (
            <p style={{ color: '#64748b', margin: 0 }}>No performance data recorded yet.</p>
          ) : (
            Object.entries(performanceStats.platformPerformance)
              .sort((a, b) => b[1].views - a[1].views)
              .map(([platform, stats]) => {
                const max = Math.max(...Object.values(performanceStats.platformPerformance).map((s) => s.views), 1)
                const pct = (stats.views / max) * 100
                return (
                  <div key={platform} style={{ marginBottom: 14, paddingBottom: 12, borderBottom: '1px solid #334155' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                      <span style={{ color: '#f1f5f9', fontSize: 14, fontWeight: 'bold' }}>{platform}</span>
                      <span style={{ color: '#94a3b8', fontSize: 12 }}>{stats.posts} post(s)</span>
                    </div>
                    <div style={{ background: '#0f172a', borderRadius: 4, height: 8, overflow: 'hidden', marginBottom: 8 }}>
                      <div style={{ width: `${pct}%`, height: '100%', background: '#3b82f6', borderRadius: 4 }} />
                    </div>
                    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', fontSize: 12, color: '#94a3b8' }}>
                      <span>👁️ {stats.views.toLocaleString()}</span>
                      <span>❤️ {stats.likes.toLocaleString()}</span>
                      <span>💬 {stats.comments.toLocaleString()}</span>
                      <span>🔁 {stats.shares.toLocaleString()}</span>
                      <span>🔖 {stats.saves.toLocaleString()}</span>
                    </div>
                  </div>
                )
              })
          )}
        </div>

        <div style={styles.card}>
          <h3 style={{ marginTop: 0, color: '#f1f5f9' }}>📝 Content Type Performance</h3>
          {Object.keys(performanceStats.contentTypePerformance).length === 0 ? (
            <p style={{ color: '#64748b', margin: 0 }}>No performance data recorded yet.</p>
          ) : (
            Object.entries(performanceStats.contentTypePerformance)
              .sort((a, b) => b[1].views - a[1].views)
              .slice(0, 10)
              .map(([ctype, stats]) => {
                const max = Math.max(...Object.values(performanceStats.contentTypePerformance).map((s) => s.views), 1)
                const pct = (stats.views / max) * 100
                return (
                  <div key={ctype} style={{ marginBottom: 14, paddingBottom: 12, borderBottom: '1px solid #334155' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                      <span style={{ color: '#f1f5f9', fontSize: 14, fontWeight: 'bold' }}>{ctype}</span>
                      <span style={{ color: '#94a3b8', fontSize: 12 }}>{stats.posts} post(s)</span>
                    </div>
                    <div style={{ background: '#0f172a', borderRadius: 4, height: 8, overflow: 'hidden', marginBottom: 8 }}>
                      <div style={{ width: `${pct}%`, height: '100%', background: '#a855f7', borderRadius: 4 }} />
                    </div>
                    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', fontSize: 12, color: '#94a3b8' }}>
                      <span>👁️ {stats.views.toLocaleString()}</span>
                      <span>❤️ {stats.likes.toLocaleString()}</span>
                      <span>💬 {stats.comments.toLocaleString()}</span>
                      <span>🔁 {stats.shares.toLocaleString()}</span>
                      <span>🔖 {stats.saves.toLocaleString()}</span>
                    </div>
                  </div>
                )
              })
          )}
        </div>
      </div>

      <div style={{ ...styles.card, marginTop: 14, borderLeft: '4px solid #eab308' }}>
        <h3 style={{ marginTop: 0, color: '#f1f5f9' }}>🏆 Best Performing Post</h3>
        {!performanceStats.bestPost ? (
          <p style={{ color: '#64748b', margin: 0 }}>No performance data recorded yet. Save a post above to see your top performer.</p>
        ) : (
          <div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 12 }}>
              <span style={{ background: '#0f172a', color: '#60a5fa', padding: '4px 10px', borderRadius: 12, fontSize: 12, fontWeight: 'bold' }}>{performanceStats.bestPost.platform || 'N/A'}</span>
              <span style={{ background: '#0f172a', color: '#a78bfa', padding: '4px 10px', borderRadius: 12, fontSize: 12, fontWeight: 'bold' }}>{performanceStats.bestPost.content_type || 'N/A'}</span>
              <span style={{ background: '#0f172a', color: '#94a3b8', padding: '4px 10px', borderRadius: 12, fontSize: 12 }}>{performanceStats.bestPost.minister_name || 'N/A'}</span>
              <span style={{ background: '#0f172a', color: '#64748b', padding: '4px 10px', borderRadius: 12, fontSize: 12 }}>Post #{performanceStats.bestPost.content_queue_id}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))', gap: 10 }}>
              {[
                { label: 'Views', value: performanceStats.bestPost.views, color: '#3b82f6' },
                { label: 'Likes', value: performanceStats.bestPost.likes, color: '#ef4444' },
                { label: 'Comments', value: performanceStats.bestPost.comments, color: '#a855f7' },
                { label: 'Shares', value: performanceStats.bestPost.shares, color: '#06b6d4' },
                { label: 'Saves', value: performanceStats.bestPost.saves, color: '#eab308' },
              ].map((s) => (
                <div key={s.label} style={{ background: '#0f172a', borderRadius: 8, padding: 10, textAlign: 'center' }}>
                  <p style={{ margin: '0 0 4px', fontSize: 11, color: '#64748b' }}>{s.label}</p>
                  <p style={{ margin: 0, fontSize: 18, fontWeight: 'bold', color: s.color }}>{Number(s.value || 0).toLocaleString()}</p>
                </div>
              ))}
            </div>
            {performanceStats.bestPost.notes && (
              <div style={{ marginTop: 12, padding: 10, background: '#0f172a', borderRadius: 8 }}>
                <p style={{ margin: '0 0 4px', fontSize: 11, color: '#64748b', textTransform: 'uppercase' }}>Notes</p>
                <p style={{ margin: 0, color: '#cbd5e1', fontSize: 13 }}>{performanceStats.bestPost.notes}</p>
              </div>
            )}
          </div>
        )}
      </div>

      <div style={{ ...styles.card, marginTop: 14, borderLeft: '4px solid #22c55e' }}>
        <h3 style={{ marginTop: 0, color: '#f1f5f9' }}>📅 Weekly Growth Insight</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 10, marginBottom: 14 }}>
          {[
            { label: 'Views', value: performanceStats.weeklyTotals.views, icon: '👁️' },
            { label: 'Likes', value: performanceStats.weeklyTotals.likes, icon: '❤️' },
            { label: 'Comments', value: performanceStats.weeklyTotals.comments, icon: '💬' },
            { label: 'Shares', value: performanceStats.weeklyTotals.shares, icon: '🔁' },
            { label: 'Saves', value: performanceStats.weeklyTotals.saves, icon: '🔖' },
            { label: 'Followers', value: performanceStats.weeklyTotals.followersGained, icon: '👥' },
          ].map((s) => (
            <div key={s.label} style={{ background: '#0f172a', borderRadius: 8, padding: 10, textAlign: 'center' }}>
              <p style={{ margin: '0 0 4px', fontSize: 11, color: '#64748b' }}>{s.icon} {s.label}</p>
              <p style={{ margin: 0, fontSize: 18, fontWeight: 'bold', color: '#f1f5f9' }}>{Number(s.value || 0).toLocaleString()}</p>
            </div>
          ))}
        </div>
        {(() => {
          const insights = []
          const w = performanceStats.weeklyTotals
          if (w.views === 0 && w.likes === 0) insights.push({ text: 'No performance recorded this week. Start logging today to see growth trends.', color: '#94a3b8', icon: '📝' })
          if (w.followersGained >= 50) insights.push({ text: 'Strong follower growth this week. Keep this momentum going!', color: '#22c55e', icon: '🚀' })
          if (w.followersGained > 0 && w.followersGained < 10) insights.push({ text: 'Follower growth is slow this week. Try posting more engaging hooks.', color: '#eab308', icon: '📊' })
          if (w.comments > 0 && w.comments >= w.likes * 0.1) insights.push({ text: 'High comment rate. Your audience is engaged in conversation.', color: '#a855f7', icon: '💬' })
          if (w.shares > 0 && w.shares >= w.likes * 0.05) insights.push({ text: 'Your content is being shared. Reach is expanding.', color: '#06b6d4', icon: '🔁' })

          const topPlatform = Object.entries(performanceStats.platformPerformance).sort((a, b) => b[1].views - a[1].views)[0]
          if (topPlatform && topPlatform[1].views > 0) insights.push({ text: `${topPlatform[0]} is your strongest platform right now. Double down on it.`, color: '#3b82f6', icon: '📡' })

          const topCtype = Object.entries(performanceStats.contentTypePerformance).sort((a, b) => b[1].views - a[1].views)[0]
          if (topCtype && topCtype[1].views > 0) insights.push({ text: `"${topCtype[0]}" is your highest-viewed content type. Create more of it.`, color: '#a855f7', icon: '🎯' })

          if (insights.length === 0) insights.push({ text: 'Keep recording performance to unlock growth insights.', color: '#94a3b8', icon: '✅' })

          return (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {insights.map((ins, i) => (
                <div key={i} style={{ background: '#0f172a', border: `1px solid ${ins.color}33`, borderRadius: 8, padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 18 }}>{ins.icon}</span>
                  <span style={{ color: ins.color, fontSize: 13, fontWeight: 'bold' }}>{ins.text}</span>
                </div>
              ))}
            </div>
          )
        })()}
      </div>

      {performanceStats.records.length > 0 && (
        <div style={{ ...styles.card, marginTop: 14 }}>
          <h3 style={{ marginTop: 0, color: '#f1f5f9' }}>🗂️ Recent Performance Records ({performanceStats.records.length})</h3>
          <div style={{ maxHeight: 320, overflowY: 'auto' }}>
            {performanceStats.records.slice(0, 25).map((r) => (
              <div key={r.id} style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: 8, padding: 12, marginBottom: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 6 }}>
                  <span style={{ color: '#f1f5f9', fontSize: 13, fontWeight: 'bold' }}>#{r.content_queue_id} · {r.platform || 'N/A'} · {r.content_type || 'N/A'}</span>
                  <span style={{ color: '#64748b', fontSize: 12 }}>{r.created_at ? new Date(r.created_at).toLocaleDateString() : ''}</span>
                </div>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', fontSize: 12, color: '#94a3b8' }}>
                  <span>👁️ {Number(r.views || 0).toLocaleString()}</span>
                  <span>❤️ {Number(r.likes || 0).toLocaleString()}</span>
                  <span>💬 {Number(r.comments || 0).toLocaleString()}</span>
                  <span>🔁 {Number(r.shares || 0).toLocaleString()}</span>
                  <span>🔖 {Number(r.saves || 0).toLocaleString()}</span>
                  <span>👥 +{Number(r.followers_gained || 0).toLocaleString()}</span>
                </div>
                {r.notes && <p style={{ margin: '6px 0 0', fontSize: 12, color: '#cbd5e1', fontStyle: 'italic' }}>"{r.notes}"</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}