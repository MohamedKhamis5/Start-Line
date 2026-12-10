function Head({ title, company, workMode, track }) {
  return (
    <div className="bg-white rounded-xl p-5 flex flex-col gap-3 w-[95%] mb-5 ">
      <h1 className="font-bold text-sm text-[#006A61]">INTERNSHIP DETAILS</h1>
      <h1 className="text-[#10213B] text-[20px] lg:text-2xl font-bold">
        {title}
      </h1>
      <p className="text-[#4B5C70] lg:text-[18px]">{company}</p>
      <div className="flex gap-3 justify-between items-center">
        <p className=" text-[#006A61] px-2.5 py-1.5 rounded-lg text-[17px]  font-semibold">
          {workMode}
        </p>
        <p className=" text-blue-400 bg-blue-50 font-semibold px-2.5 py-1.5 rounded-lg text-[17px]">
          {track}
        </p>
        <button
          type="button"
          className="bg-[#E0F4EB] text-[#006A61] px-2.5 py-1.5 rounded-lg text-[17px]"
        >
          Save
        </button>
      </div>
    </div>
  );
}

export default Head;
