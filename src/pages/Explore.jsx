import { useState } from "react";
import Define from "../components/explore/Define";
import Filter from "../components/explore/Filter";
import InternCard from "../components/explore/InternCard";
function Explore({internships}) {
  const [search, setSearch] = useState("");
  const [track, setTrack] = useState("All");
  const [mode, setMode] = useState("All");
  const Filtered = internships.filter((intern) => {
    if (
      !intern.title
        .toLocaleLowerCase()
        .includes(search.toLocaleLowerCase().trim())
    ) {
      return false;
    }
    if (track !== "All" && intern.track !== track) return false;
    if (mode !== "All" && intern.workMode !== mode) return false;
    return true;
  });
  return (
    <div className="min-h-165 bg-[#FCF9F4] ">
      <Define />
      <Filter
        search={search}
        setSearch={setSearch}
        track={track}
        setTrack={setTrack}
        mode={mode}
        setMode={setMode}
      />
      <p className="p-5 text-[#10213B] font-bold text-sm lg:text-base">{Filtered.length} Opportunities</p>
      <div className="bg-[#FCF9F4] flex-col flex items-center gap-5 ">
        {Filtered.length > 0 ? (
          Filtered.map((intern) => {
            return <InternCard key={intern.id} {...intern} />;
          })
        ) : (
          <h1 className="bg-[#FCF9F4] flex items-center justify-center font-bold text-2xl h-78 p-4">
            No Internships Found
          </h1>
        )}
      </div>
    </div>
  );
}

export default Explore;
