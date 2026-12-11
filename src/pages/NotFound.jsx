import { Link } from "react-router";
import { FaAngleLeft } from "react-icons/fa";

function NotFound() {
  return (
    <div className="flex flex-col min-h-165 bg-[#FCF9F4] px-5 py-15 items-center justify-center">
        <Link
          to="/"
          className=" text-[#006A61] font-semibold flex items-center gap-2 absolute lg:left-30 left-10 top-40"
        >
          <FaAngleLeft />
          Back to Internships
        </Link>
      <p className="text-4xl font-bold text-[#006A61] tracking-tight">Page Not Found</p>
    </div>
  );
}

export default NotFound