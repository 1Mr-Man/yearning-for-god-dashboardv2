export default function Ministers({
  ministers,
  search,
  setSearch,
  filteredMinisters,
  openMinisterProfile,
  getMinisterName,
  getMinisterMinistry,
  styles,
}) {
  return (
    <div>
      <h2>Ministers Loaded: {ministers.length}</h2>
      <input type="text" placeholder="Search ministers..." value={search} onChange={(e) => setSearch(e.target.value)} style={styles.search} />
      <p>Showing: {filteredMinisters.length}</p>
      {filteredMinisters.slice(0, 50).map((minister) => (
        <div key={minister.id} style={styles.listItem} onClick={() => openMinisterProfile(minister)}>
          <strong>{getMinisterName(minister)}</strong>
          <p>{getMinisterMinistry(minister)}</p>
          <small>Tap to view profile</small>
        </div>
      ))}
    </div>
  )
}