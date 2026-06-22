export default function Queue({
  queue,
  queueView,
  setQueueView,
  queueFilter,
  setQueueFilter,
  draftCount,
  scheduledCount,
  publishedCount,
  queueSearch,
  setQueueSearch,
  queueSort,
  setQueueSort,
  filteredQueue,
  groupedCalendar,
  editingPostId,
  setEditingPostId,
  editedContent,
  setEditedContent,
  busy,
  formatLocalDatetimeString,
  updateScheduleDate,
  saveEditedPost,
  duplicateQueueItem,
  updateStatus,
  deleteQueueItem,
  styles,
}) {
  return (
    <div>
      <h2>📑 Content Queue</h2>
      <div style={styles.filterBox}>
        <button style={queueView === 'list' ? styles.activeFilterButton : styles.smallButton} onClick={() => setQueueView('list')}>List View</button>
        <button style={queueView === 'calendar' ? styles.activeFilterButton : styles.smallButton} onClick={() => setQueueView('calendar')}>Calendar View</button>
      </div>
      <p>Total Saved Posts: {queue.length}</p>
      <div style={styles.filterBox}>
        <button style={queueFilter === 'all' ? styles.activeFilterButton : styles.smallButton} onClick={() => setQueueFilter('all')}>All ({queue.length})</button>
        <button style={queueFilter === 'draft' ? styles.activeFilterButton : styles.smallButton} onClick={() => setQueueFilter('draft')}>Draft ({draftCount})</button>
        <button style={queueFilter === 'scheduled' ? styles.activeFilterButton : styles.smallButton} onClick={() => setQueueFilter('scheduled')}>Scheduled ({scheduledCount})</button>
        <button style={queueFilter === 'published' ? styles.activeFilterButton : styles.smallButton} onClick={() => setQueueFilter('published')}>Published ({publishedCount})</button>
      </div>
      <input type="text" placeholder="Search queue..." value={queueSearch} onChange={(e) => setQueueSearch(e.target.value)} style={styles.search} />
      <select value={queueSort} onChange={(e) => setQueueSort(e.target.value)} style={styles.dateInput}>
        <option value="newest">Newest First</option>
        <option value="oldest">Oldest First</option>
        <option value="schedule">Schedule Date</option>
      </select>
      <p>Showing: {filteredQueue.length}</p>
      {queueView === 'list' && (
        <>
          {filteredQueue.map((item) => (
            <div key={item.id} style={styles.listItem}>
              <h3>{item.platform} - {item.content_type}</h3>
              <p><strong>Minister:</strong> {item.minister_name}</p>
              {item.campaign_stage && <p><strong>Campaign Stage:</strong> {item.campaign_stage}</p>}
              <p><strong>Status:</strong> {item.status}</p>
              <p><strong>Scheduled For:</strong> {item.scheduled_at ? new Date(item.scheduled_at).toLocaleString() : 'Not scheduled'}</p>
              <input type="datetime-local" value={formatLocalDatetimeString(item.scheduled_at)} onChange={(e) => updateScheduleDate(item.id, e.target.value)} style={styles.dateInput} disabled={busy} />
              {editingPostId === item.id ? (<textarea value={editedContent} onChange={(e) => setEditedContent(e.target.value)} style={styles.textarea} />) : (<textarea value={item.content_text} readOnly style={styles.textarea} />)}
              {editingPostId === item.id ? (<><button style={styles.smallButton} disabled={busy} onClick={() => saveEditedPost(item.id)}>Save</button><button style={styles.smallButton} onClick={() => { setEditingPostId(null); setEditedContent('') }}>Cancel</button></>) : (<button style={styles.smallButton} onClick={() => { setEditingPostId(item.id); setEditedContent(item.content_text) }}>Edit</button>)}
              <button style={styles.smallButton} disabled={busy} onClick={() => duplicateQueueItem(item)}>Duplicate</button>
              <button style={styles.smallButton} disabled={busy} onClick={() => updateStatus(item.id, 'draft')}>Draft</button>
              <button style={styles.smallButton} disabled={busy} onClick={() => updateStatus(item.id, 'scheduled')}>Scheduled</button>
              <button style={styles.smallButton} disabled={busy} onClick={() => updateStatus(item.id, 'published')}>Published</button>
              <button style={styles.deleteButton} disabled={busy} onClick={() => deleteQueueItem(item.id)}>Delete</button>
            </div>
          ))}
        </>
      )}
      {queueView === 'calendar' && (
        <div>
          {Object.keys(groupedCalendar).length === 0 && <p>No scheduled posts yet.</p>}
          {Object.keys(groupedCalendar).map((date) => (
            <div key={date} style={styles.card}>
              <h3>📆 {date}</h3>
              {groupedCalendar[date].map((item) => (
                <div key={item.id} style={styles.calendarItem}>
                  <strong>{item.minister_name}</strong>
                  <p>{item.platform} - {item.campaign_stage || item.content_type}</p>
                  <p>{new Date(item.scheduled_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                  <p>Status: {item.status}</p>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
