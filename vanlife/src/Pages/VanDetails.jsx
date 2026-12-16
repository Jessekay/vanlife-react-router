import { useParams } from "react-router-dom"
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function VanDetails() {

  const params = useParams();
  const [van, setVan] = useState(null);

  useEffect(() => {
    fetch(`/api/vans/${params.id}`)
    .then(res => res.json())
    .then(data => setVan(data.vans))
  }, [params.id])

  return (
    <div className="flex-1 bg-[#FFF7ED] px-6 sm:px-12 py-12">
      <div className="max-w-2xl mx-auto">
        {van ? (
          <div className="flex flex-col text-[#161616]">
          <Link to="/vans" className="underline">Back to all vans</Link>
            <img
              className="w-full aspect-square object-cover rounded-md mb-8"
              src={van.imageUrl}
              alt={van.name}
            />
            <i
              className={`not-italic capitalize self-start px-6 py-1.5 rounded-md text-sm font-semibold text-[#FFEAD0] ${
                van.type === "simple"
                  ? "bg-[#E17654]"
                  : van.type === "rugged"
                  ? "bg-[#115E59]"
                  : "bg-[#161616]"
              }`}
            >
              {van.type}
            </i>
            <h2 className="text-[32px] font-bold leading-tight mt-5 mb-2.5">
              {van.name}
            </h2>
            <p className="text-2xl font-bold mb-3">
              ${van.price}
              <span className="text-xl font-normal">/day</span>
            </p>
            <p className="text-base font-medium leading-7 mb-8">
              {van.description}
            </p>
            <button className="w-full bg-[#FF8C38] hover:bg-[#e87b2b] text-white font-bold text-lg py-3 rounded-md cursor-pointer transition-colors">
              Rent this van
            </button>
          </div>
        ) : (
          <h2 className="text-2xl font-bold text-[#161616]">Loading...</h2>
        )}
      </div>
    </div>
  )
}