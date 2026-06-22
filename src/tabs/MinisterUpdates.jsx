export default function MinisterUpdates({
  ministers,
  ministerUpdateStats,
  ministerUpdateSearch,
  setMinisterUpdateSearch,
  selectedUpdateMinister,
  ministerUpdateForm,
  setMinisterUpdateForm,
  ministerEventForm,
  setMinisterEventForm,
  selectMinisterForUpdate,
  updateMinisterProfileInfo,
  saveMinisterEvent,
  updateMinisterEventStatus,
  deleteMinisterEvent,
  styles,
}) {
  return (
    <div>
      <h2 style={styles.subtitle}>👤 Minister Profile Update + Event Verification v1</h2>

      <div style={{ ...styles.card, background: '#7f1d1d', borderColor: '#fecaca' }}>
        <p style={{ margin: 0, fontSize: 13 }}>⚠️ Missing birthdays can prevent Birthday Campaigns from generating.</p>
      </div>
      <div style={{ ...styles.card, background: '#78350f', borderColor: '#fcd34d' }}>
        <p style={{ margin: 0, fontSize: 13 }}>⚠️ Verify dates before generating public honour posts.</p>
      </div>

      <div style={styles.missionGrid}>
        <div style={styles.missionCard}><div style={styles.missionIcon}>🎂</div><div style={styles.missionLabel}>No Birthday</div><div style={styles.missionValue}>{ministerUpdateStats.missingBirthday}</div><div style={styles.missionSub}>ministers</div></div>
        <div style={styles.missionCard}><div style={styles.missionIcon}>⛪</div><div style={styles.missionLabel}>No Ministry</div><div style={styles.missionValue}>{ministerUpdateStats.missingMinistry}</div><div style={styles.missionSub}>ministers</div></div>
        <div style={styles.missionCard}><div style={styles.missionIcon}>🌍</div><div style={styles.missionLabel}>No Country</div><div style={styles.missionValue}>{ministerUpdateStats.missingCountry}</div><div style={styles.missionSub}>ministers</div></div>
        <div style={styles.missionCard}><div style={styles.missionIcon}>📝</div><div style={styles.missionLabel}>No Biography</div><div style={styles.missionValue}>{ministerUpdateStats.missingBio}</div><div style={styles.missionSub}>ministers</div></div>
        <div style={styles.missionCard}><div style={styles.missionIcon}>🔍</div><div style={styles.missionLabel}>Needs Verify</div><div style={styles.missionValue}>{ministerUpdateStats.needsVerification}</div><div style={styles.missionSub}>ministers</div></div>
        <div style={styles.missionCard}><div style={styles.missionIcon}>📅</div><div style={styles.missionLabel}>BDays ≤30d</div><div style={styles.missionValue}>{ministerUpdateStats.upcoming30.length}</div><div style={styles.missionSub}>upcoming</div></div>
        <div style={styles.missionCard}><div style={styles.missionIcon}>📅</div><div style={styles.missionLabel}>BDays ≤60d</div><div style={styles.missionValue}>{ministerUpdateStats.upcoming60.length}</div><div style={styles.missionSub}>upcoming</div></div>
        <div style={styles.missionCard}><div style={styles.missionIcon}>📅</div><div style={styles.missionLabel}>BDays ≤90d</div><div style={styles.missionValue}>{ministerUpdateStats.upcoming90.length}</div><div style={styles.missionSub}>upcoming</div></div>
      </div>

      <div style={styles.card}>
        <h3 style={{ marginTop: 0 }}>🔎 Search & Select Minister</h3>
        <input type="text" placeholder="Search minister by name..." value={ministerUpdateSearch} onChange={(e) => setMinisterUpdateSearch(e.target.value)} style={styles.search} />
        <div style={{ maxHeight: 220, overflowY: 'auto' }}>
          {ministers
            .filter((m) => !ministerUpdateSearch || (m.minister_name || '').toLowerCase().includes(ministerUpdateSearch.toLowerCase()))
            .slice(0, 50)
            .map((m) => (
              <div key={m.id} style={{ ...styles.calendarItem, cursor: 'pointer', borderColor: selectedUpdateMinister && selectedUpdateMinister.id === m.id ? '#22c55e' : '#334155' }} onClick={() => selectMinisterForUpdate(m)}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6 }}>
                  <strong style={{ color: '#f1f5f9' }}>{m.minister_name || '(no name)'}</strong>
                  <span style={{ fontSize: 12, color: '#94a3b8' }}>{m.ministry_name || '—'} · {m.country || '—'}</span>
                </div>
              </div>
            ))}
        </div>
      </div>

      {selectedUpdateMinister && (
        <div style={styles.card}>
          <h3 style={{ marginTop: 0 }}>✏️ Update Minister: {selectedUpdateMinister.minister_name}</h3>
          <input type="text" placeholder="Minister Name" value={ministerUpdateForm.minister_name} onChange={(e) => setMinisterUpdateForm({ ...ministerUpdateForm, minister_name: e.target.value })} style={styles.search} />
          <input type="text" placeholder="Ministry Name" value={ministerUpdateForm.ministry_name} onChange={(e) => setMinisterUpdateForm({ ...ministerUpdateForm, ministry_name: e.target.value })} style={styles.search} />
          <input type="text" placeholder="Country" value={ministerUpdateForm.country} onChange={(e) => setMinisterUpdateForm({ ...ministerUpdateForm, country: e.target.value })} style={styles.search} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
            <input type="date" value={ministerUpdateForm.birthday} onChange={(e) => setMinisterUpdateForm({ ...ministerUpdateForm, birthday: e.target.value })} style={styles.dateInput} />
            <input type="date" value={ministerUpdateForm.date_of_birth} onChange={(e) => setMinisterUpdateForm({ ...ministerUpdateForm, date_of_birth: e.target.value })} style={styles.dateInput} />
          </div>
          <input type="text" placeholder="Birthday Text (e.g. Happy Birthday Pastor!)" value={ministerUpdateForm.birthday_text} onChange={(e) => setMinisterUpdateForm({ ...ministerUpdateForm, birthday_text: e.target.value })} style={styles.search} />
          <textarea placeholder="Biography" value={ministerUpdateForm.biography} onChange={(e) => setMinisterUpdateForm({ ...ministerUpdateForm, biography: e.target.value })} style={styles.textarea} />
          <input type="text" placeholder="Status (e.g. active)" value={ministerUpdateForm.status} onChange={(e) => setMinisterUpdateForm({ ...ministerUpdateForm, status: e.target.value })} style={styles.search} />
          <select value={ministerUpdateForm.verification_status} onChange={(e) => setMinisterUpdateForm({ ...ministerUpdateForm, verification_status: e.target.value })} style={styles.search}>
            {['unverified', 'verified', 'needs review'].map((v) => (<option key={v} value={v}>{v}</option>))}
          </select>
          <input type="text" placeholder="Source Note (where info came from)" value={ministerUpdateForm.source_note} onChange={(e) => setMinisterUpdateForm({ ...ministerUpdateForm, source_note: e.target.value })} style={styles.search} />
          <button style={styles.actionButton} onClick={updateMinisterProfileInfo}>💾 Save Minister Update</button>
        </div>
      )}

      <div style={styles.card}>
        <h3 style={{ marginTop: 0 }}>📅 Add Minister Event</h3>
        <input type="text" placeholder="Minister Name" value={ministerEventForm.minister_name} onChange={(e) => setMinisterEventForm({ ...ministerEventForm, minister_name: e.target.value })} style={styles.search} />
        <input type="text" placeholder="Event Name" value={ministerEventForm.event_name} onChange={(e) => setMinisterEventForm({ ...ministerEventForm, event_name: e.target.value })} style={styles.search} />
        <select value={ministerEventForm.event_type} onChange={(e) => setMinisterEventForm({ ...ministerEventForm, event_type: e.target.value })} style={styles.search}>
          {['Birthday', 'Ministry Anniversary', 'Annual Program', 'Conference', 'Memorial', 'Ordination', 'Special Service', 'Custom Event'].map((t) => (<option key={t} value={t}>{t}</option>))}
        </select>
        <input type="date" value={ministerEventForm.event_date} onChange={(e) => setMinisterEventForm({ ...ministerEventForm, event_date: e.target.value })} style={styles.dateInput} />
        <label style={{ display: 'flex', gap: 8, alignItems: 'center', margin: '10px 0', fontSize: 14 }}>
          <input type="checkbox" checked={!!ministerEventForm.recurring_yearly} onChange={(e) => setMinisterEventForm({ ...ministerEventForm, recurring_yearly: e.target.checked })} />
          Recurring Yearly
        </label>
        <input type="text" placeholder="Source Note" value={ministerEventForm.source_note} onChange={(e) => setMinisterEventForm({ ...ministerEventForm, source_note: e.target.value })} style={styles.search} />
        <select value={ministerEventForm.verification_status} onChange={(e) => setMinisterEventForm({ ...ministerEventForm, verification_status: e.target.value })} style={styles.search}>
          {['unverified', 'verified', 'needs review'].map((v) => (<option key={v} value={v}>{v}</option>))}
        </select>
        <textarea placeholder="Notes" value={ministerEventForm.notes} onChange={(e) => setMinisterEventForm({ ...ministerEventForm, notes: e.target.value })} style={styles.textarea} />
        <button style={styles.actionButton} onClick={saveMinisterEvent}>💾 Save Event</button>
      </div>

      <div style={styles.card}>
        <h3 style={{ marginTop: 0 }}>📋 All Events ({ministerUpdateStats.events.length})</h3>
        {ministerUpdateStats.events.length === 0 && <p style={{ margin: 0, color: '#94a3b8' }}>No events yet.</p>}
        {ministerUpdateStats.events.map((e) => {
          const vColor = e.verification_status === 'verified' ? '#22c55e' : e.verification_status === 'needs review' ? '#f59e0b' : '#94a3b8'
          return (
            <div key={e.id} style={styles.calendarItem}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 6 }}>
                <strong style={{ color: '#f1f5f9' }}>{e.event_name}</strong>
                <span style={{ background: vColor, color: '#0f172a', padding: '2px 8px', borderRadius: 6, fontSize: 11, fontWeight: 'bold', textTransform: 'uppercase' }}>{e.verification_status || 'unverified'}</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>
                <span>👤 {e.minister_name || '—'}</span>
                <span>🏷️ {e.event_type || '—'}</span>
                <span>📅 {e.event_date || '—'}</span>
                {e._days !== null && e._days !== undefined && <span>⏰ {e._days} days</span>}
                {e.recurring_yearly && <span>🔁 yearly</span>}
              </div>
              {e.notes && <p style={{ margin: '4px 0', fontSize: 12, color: '#cbd5e1', fontStyle: 'italic' }}>"{e.notes}"</p>}
              <div style={styles.filterBox}>
                <button style={styles.smallButton} onClick={() => updateMinisterEventStatus(e.id, 'verified')}>✅ Verify</button>
                <button style={styles.smallButton} onClick={() => updateMinisterEventStatus(e.id, 'needs review')}>🔎 Needs Review</button>
                <button style={styles.smallButton} onClick={() => updateMinisterEventStatus(e.id, 'unverified')}>↩️ Unverify</button>
                <button style={styles.deleteButton} onClick={() => deleteMinisterEvent(e.id)}>🗑️ Delete</button>
              </div>
            </div>
          )
        })}
      </div>

      <div style={styles.card}>
        <h3 style={{ marginTop: 0 }}>⏰ Upcoming Events</h3>
        {[
          { label: 'Next 7 days', list: ministerUpdateStats.upcoming7 },
          { label: 'Next 14 days', list: ministerUpdateStats.upcoming14 },
          { label: 'Next 30 days', list: ministerUpdateStats.upcomingEvents30 || [] },
          { label: 'Next 60 days', list: ministerUpdateStats.upcomingEvents60 || [] },
          { label: 'Next 90 days', list: ministerUpdateStats.upcomingEvents90 || [] },
        ].map((bucket) => (
          <div key={bucket.label} style={{ marginBottom: 12 }}>
            <strong style={{ color: '#f1f5f9' }}>{bucket.label} ({bucket.list.length})</strong>
            {bucket.list.length === 0 && <p style={{ margin: '4px 0', color: '#64748b', fontSize: 12 }}>None</p>}
            {bucket.list.map((e) => (
              <div key={`${bucket.label}-${e.id}`} style={{ fontSize: 12, color: '#cbd5e1', padding: '4px 0' }}>
                — {e.event_name} — {e.minister_name} — {e.event_date} ({e._days}d)
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}