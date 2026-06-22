import React, { useEffect, useState, useCallback } from 'react';

export default function YouTubeSermons({
  supabase,
  weeklySermons,
  setWeeklySermons,
  setActiveTab,
  styles,
}) {
  const [sources, setSources] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({
    minister_name: '',
    sermon_title: '',
    youtube_url: '',
    transcript: '',
    notes: '',
    use_for_weekly_plan: false,
    status: 'new',
  });

  const flash = (m) => {
    setMessage(m);
    setTimeout(() => setMessage(''), 3500);
  };

  const loadSources = useCallback(async () => {
    if (!supabase) return;
    setLoading(true);
    const { data, error } = await supabase
      .from('youtube_sermon_sources')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) {
      flash('Error loading sources: ' + error.message);
    } else {
      setSources(data || []);
    }
    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    loadSources();
  }, [loadSources]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.sermon_title.trim() || !form.minister_name.trim()) {
      flash('Minister name and sermon title are required.');
      return;
    }
    setSaving(true);
    const payload = {
      ...form,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    const { error } = await supabase
      .from('youtube_sermon_sources')
      .insert([payload]);
    setSaving(false);
    if (error) {
      flash('Error saving: ' + error.message);
      return;
    }
    flash('Sermon source added.');
    setForm({
      minister_name: '',
      sermon_title: '',
      youtube_url: '',
      transcript: '',
      notes: '',
      use_for_weekly_plan: false,
      status: 'new',
    });
    loadSources();
  };

  const toggleUseForPlan = async (row) => {
    const next = !row.use_for_weekly_plan;
    const { error } = await supabase
      .from('youtube_sermon_sources')
      .update({ use_for_weekly_plan: next, updated_at: new Date().toISOString() })
      .eq('id', row.id);
    if (error) {
      flash('Update error: ' + error.message);
      return;
    }
    setSources((prev) =>
      prev.map((s) => (s.id === row.id ? { ...s, use_for_weekly_plan: next } : s))
    );
  };

  const handleDelete = async (row) => {
    if (!window.confirm(`Delete "${row.sermon_title}"?`)) return;
    const { error } = await supabase
      .from('youtube_sermon_sources')
      .delete()
      .eq('id', row.id);
    if (error) {
      flash('Delete error: ' + error.message);
      return;
    }
    setSources((prev) => prev.filter((s) => s.id !== row.id));
    flash('Deleted.');
  };

  const handleGenerateWeeklyPlan = () => {
    const selected = sources
      .filter((s) => s.use_for_weekly_plan)
      .slice(0, 7);

    if (selected.length === 0) {
      flash('Select at least one sermon source (toggle "Use for weekly plan").');
      return;
    }

    const mapped = selected.map((s) => ({
      title: s.sermon_title,
      minister: s.minister_name,
      notes: s.transcript || s.notes || s.youtube_url || '',
    }));

    if (typeof setWeeklySermons === 'function') {
      const padded = [
        ...mapped,
        ...Array.from({ length: Math.max(0, 7 - mapped.length) }, () => ({
          title: '',
          minister: '',
          notes: '',
        })),
      ]
      
      setWeeklySermons(padded)
      flash(
        `Loaded ${mapped.length} sermon(s) into Weekly Planner. Open Sunday Workflow and click "Generate Full Weekly Plan".`
      );
    } else {
      flash('Weekly planner state is not available.');
    }
  };

  const goToSundayWorkflow = () => {
    if (typeof setActiveTab === 'function') {
      setActiveTab('sunday-workflow');
    }
  };

  const selectedCount = sources.filter((s) => s.use_for_weekly_plan).length;

  return (
    <div style={styles?.container || { padding: 16 }}>
      <h2 style={styles?.heading || { marginBottom: 12 }}>
        YouTube Sermon Importer
      </h2>

      {message && (
        <div
          style={{
            padding: 10,
            marginBottom: 12,
            background: '#eef6ff',
            border: '1px solid #b6dcff',
            borderRadius: 6,
            fontSize: 14,
          }}
        >
          {message}
        </div>
      )}

      <form
        onSubmit={handleAdd}
        style={{
          display: 'grid',
          gap: 8,
          padding: 12,
          border: '1px solid #ddd',
          borderRadius: 8,
          marginBottom: 20,
          background: '#fafafa',
        }}
      >
        <h3 style={{ margin: 0 }}>Add Sermon Source</h3>

        <input
          type="text"
          placeholder="Minister name"
          value={form.minister_name}
          onChange={(e) => handleChange('minister_name', e.target.value)}
          style={styles?.input || { padding: 8 }}
        />
        <input
          type="text"
          placeholder="Sermon title"
          value={form.sermon_title}
          onChange={(e) => handleChange('sermon_title', e.target.value)}
          style={styles?.input || { padding: 8 }}
        />
        <input
          type="url"
          placeholder="YouTube URL"
          value={form.youtube_url}
          onChange={(e) => handleChange('youtube_url', e.target.value)}
          style={styles?.input || { padding: 8 }}
        />
        <textarea
          placeholder="Transcript (optional)"
          value={form.transcript}
          onChange={(e) => handleChange('transcript', e.target.value)}
          rows={4}
          style={styles?.input || { padding: 8 }}
        />
        <textarea
          placeholder="Notes (optional)"
          value={form.notes}
          onChange={(e) => handleChange('notes', e.target.value)}
          rows={2}
          style={styles?.input || { padding: 8 }}
        />

        <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <input
            type="checkbox"
            checked={form.use_for_weekly_plan}
            onChange={(e) =>
              handleChange('use_for_weekly_plan', e.target.checked)
            }
          />
          Use for weekly plan
        </label>

        <button
          type="submit"
          disabled={saving}
          style={styles?.button || {
            padding: '10px 14px',
            background: '#2b6cb0',
            color: 'white',
            border: 'none',
            borderRadius: 6,
            cursor: 'pointer',
          }}
        >
          {saving ? 'Saving...' : 'Add Sermon Source'}
        </button>
      </form>

      <div
        style={{
          display: 'flex',
          gap: 8,
          alignItems: 'center',
          marginBottom: 12,
          flexWrap: 'wrap',
        }}
      >
        <button
          onClick={handleGenerateWeeklyPlan}
          style={styles?.button || {
            padding: '10px 14px',
            background: '#2f855a',
            color: 'white',
            border: 'none',
            borderRadius: 6,
            cursor: 'pointer',
          }}
        >
          Generate Weekly Plan from Selected ({selectedCount}/7)
        </button>
        <button
          onClick={goToSundayWorkflow}
          style={styles?.button || {
            padding: '10px 14px',
            background: '#4a5568',
            color: 'white',
            border: 'none',
            borderRadius: 6,
            cursor: 'pointer',
          }}
        >
          Open Sunday Workflow
        </button>
      </div>

      <h3>Saved Sermon Sources</h3>
      {loading ? (
        <p>Loading...</p>
      ) : sources.length === 0 ? (
        <p>No sermon sources yet.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 10 }}>
          {sources.map((s) => (
            <li
              key={s.id}
              style={{
                padding: 12,
                border: '1px solid #e2e8f0',
                borderRadius: 8,
                background: 'white',
              }}
            >
              <div style={{ fontWeight: 600 }}>{s.sermon_title}</div>
              <div style={{ fontSize: 13, color: '#555' }}>
                {s.minister_name}
              </div>
              {s.youtube_url && (
                <div style={{ fontSize: 13, marginTop: 4 }}>
                  <a href={s.youtube_url} target="_blank" rel="noreferrer">
                    {s.youtube_url}
                  </a>
                </div>
              )}
              {s.notes && (
                <div style={{ fontSize: 13, marginTop: 4 }}>
                  <em>{s.notes}</em>
                </div>
              )}
              <div
                style={{
                  display: 'flex',
                  gap: 10,
                  alignItems: 'center',
                  marginTop: 8,
                  flexWrap: 'wrap',
                }}
              >
                <label
                  style={{ display: 'flex', alignItems: 'center', gap: 6 }}
                >
                  <input
                    type="checkbox"
                    checked={!!s.use_for_weekly_plan}
                    onChange={() => toggleUseForPlan(s)}
                  />
                  Use for weekly plan
                </label>
                <button
                  onClick={() => handleDelete(s)}
                  style={{
                    padding: '6px 10px',
                    background: '#c53030',
                    color: 'white',
                    border: 'none',
                    borderRadius: 6,
                    cursor: 'pointer',
                  }}
                >
                  Delete
                </button>
                <span style={{ fontSize: 12, color: '#888' }}>
                  Status: {s.status || 'new'}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
