import { Link } from "react-router-dom";
export default function Home() {
  return (
    <div className="space-y-8">
      <div className="bg-green-700 text-white p-8 md:p-12 rounded-2xl text-center">
        <h1 className="text-3xl md:text-5xl font-bold">Find Your Next Home in Homa Bay Town 🏠</h1>
        <p className="mt-3 text-green-100">Verified houses near Tom Mboya University. Sofia, Shauri Yako, Arujo, Milimani & more. No brokers, no scams.</p>
        <div className="flex justify-center gap-3 mt-6">
          <Link to="/houses" className="bg-white text-green-700 px-6 py-3 rounded-lg font-bold">Browse Houses</Link>
          <Link to="/register/landlord" className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-bold">List Your House</Link>
        </div>
      </div>
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="font-bold text-xl mb-3">Popular Areas - Homa Bay Town</h2>
        <div className="flex flex-wrap gap-2">
          {["Sofia","Shauri Yako","Near Tom Mboya University","Arujo","Macedonia","Makongeni"].map(a => (
            <Link key={a} to={`/houses`} className="bg-gray-100 px-4 py-2 rounded-full text-sm font-medium">{a}</Link>
          ))}
        </div>
      </div>
    </div>
  );
}