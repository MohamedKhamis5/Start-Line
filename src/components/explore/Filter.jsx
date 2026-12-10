function Filter({ search, setSearch, mode, setMode, track, setTrack }) {
    const handleReaet=()=>{
        setSearch("")
        setTrack("All")
        setMode("All")
    }
    const selectClass =
      "bg-white text-[#10213B] text-sm font-medium px-3 py-2 rounded-xl border border-[#E5E0D8] focus:outline-none focus:ring-2 focus:ring-[#006A61]/30 focus:border-[#006A61] cursor-pointer";
  return (
    <div className="bg-[#FCF9F4] flex-col  p-4">
      <input
        type="text"
        placeholder="Search by Internship Title"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="p-2 bg-white rounded-xl w-full mb-6"
      />
      <div className="flex gap-5">
        <select value={track} onChange={(e) => setTrack(e.target.value)} className={selectClass}>
          <option value="All">All</option>
          <option value="frontend">Frontend</option>
          <option value="backend">Backend</option>
          <option value="fullstack">Fullstack</option>
        </select>
        <select value={mode} onChange={(e) => setMode(e.target.value)} className={selectClass}>
          <option value="All">All</option>
          <option value="on-site">On-Site</option>
          <option value="hybrid">Hybrid</option>
          <option value="remote">Remote</option>
        </select>
        <button type="button" onClick={handleReaet} className="text-[#006A61] font-semibold text-sm disabled:opacity-50" disabled={search===""&&mode==="All"&&track==="All"}>Reset</button>
      </div>
    </div>
  );
}

export default Filter;
