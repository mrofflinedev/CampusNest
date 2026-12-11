import { Link } from "react-router-dom";
export default function HouseCard({ house }) {
  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <img src={house.image} className="h-48 w-full object-cover" />
      <div className="p-4">
        <h2 className="font-bold">{house.title}</h2>
        <p className="text-gray-500 text-sm">{house.location}, Homa Bay</p>
        <p className="mt-2 text-green-700 font-bold">KSh {house.rent} / month</p>
        <p className="text-sm">{house.type} • {house.rooms} room(s)</p>
        <Link to={`/houses/${house.id}`} className="mt-3 block text-center w-full bg-green-700 text-white py-2 rounded">View Details</Link>
      </div>
    </div>
  );
}