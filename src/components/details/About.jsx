function About({ description }) {
  return (
    <div className="bg-white rounded-xl p-5 flex flex-col gap-3 w-[95%]  mb-5">
      <h1 className="font-bold text-[20px] text-[#10213B] lg:text-2xl">About the internship</h1>
      <p className="text-[#4B5C70] text-[14px] lg:text-base">{description}</p>
    </div>
  );
}

export default About;
