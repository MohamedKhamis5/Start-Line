import Head from "../components/details/Head";
import { Link, useParams } from "react-router";
import About from "../components/details/About";
import Needs from "../components/details/Needs";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";

function InternDetails({ internships }) {
  const { id } = useParams();
  const intern = internships.find((intern) => intern.id === id);
  const internIndex = internships.findIndex((intern) => intern.id === id);
  const prev = internships[internIndex - 1];
  const next = internships[internIndex + 1];
  console.log(prev, next);

  if (!intern) {
    return (
      <div className="p-5 min-h-165 bg-[#FCF9F4] flex flex-col  justify-center items-center">
        <Link
          to="/"
          className=" text-[#006A61] font-semibold flex items-center gap-2 absolute lg:left-30 left-10 top-40"
        >
          <FaAngleLeft />
          Back to Internships
        </Link>
        <h1 className=" text-[#10213B]  text-3xl tracking-tight font-bold ">
          Internship Not Found
        </h1>
      </div>
    );
  }

  const { title, company, track, description, workMode, skills } = intern;
  return (
    <div className="flex flex-col min-h-165 bg-[#FCF9F4] px-5 py-15 items-center justify-between">
      <Link
        to="/"
        className="self-start mb-5 ml-8 text-[#006A61] font-semibold flex items-center gap-2"
      >
        <FaAngleLeft />
        Back to Internships
      </Link>
      <Head title={title} company={company} track={track} workMode={workMode} />
      <About description={description} />
      <Needs skills={skills} />

      <div className="flex justify-between  w-full px-10 items-center">
        {prev ? (
          <Link
            to={`/intern/${prev.id}`}
            className="flex items-center gap-2 text-red-400"
          >
            <FaAngleLeft color="red" /> {prev.title}
          </Link>
        ) : (
          <p className="text-red-400 opacity-40">No Previous</p>
        )}
        {next ? (
          <Link
            to={`/intern/${next.id}`}
            className="flex items-center gap-2 text-green-400"
          >
            {next.title} <FaAngleRight color="green" />
          </Link>
        ) : (
          <p className="text-green-400 opacity-40">No Next</p>
        )}
      </div>
    </div>
  );
}

export default InternDetails;
