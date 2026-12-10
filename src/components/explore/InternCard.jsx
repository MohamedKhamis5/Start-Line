import { useNavigate } from "react-router";
function InternCard({ id, title, company, workMode, skills }) {
  const navigate = useNavigate();
  return (
    <div
      className="bg-white rounded-xl p-5 flex flex-col gap-1 w-[95%]  mb-5"
      onClick={() => navigate(`/intern/${id}`)}
    >
      <div className="flex justify-between">
        <h1 className="text-[#10213B] text-[20px] font-bold">{title}</h1>
        <button
          type="button"
          className="bg-[#E0F4EB] text-[#006A61] px-2.5 py-1.5 rounded-lg"
        >
          Save
        </button>
      </div>
      <p className="text-[#4B5C70]">{company}</p>
      <div className="flex gap-3 items-center">
        <p className="text-[#006A61] font-semibold">{workMode}</p>
        {skills.map((skill) => (
          <p key={id} className="text-[#4B5C70]">
            {skill} .
          </p>
        ))}
      </div>
    </div>
  );
}

export default InternCard;
