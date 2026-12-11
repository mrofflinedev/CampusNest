import { Link,Outlet } from "react-router-dom";

export default function Layout(){
    return(
       <div className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow p-4 flex justify-between items-center">
            <Link to="/houses" className="text-xl font-bold text-green-700">CampusNest</Link>
            <div className="flex gap-4">
                <Link to="/houses">Houses</Link>
                <Link to="/login">Login</Link>
                <Link to="/register" className="bg-green-700 text-white px-3 py-1 rounded">Register</Link>
                </div>
                </nav>
                <main className="max-w-6xl mx-auto p-4">
                    <Outlet>
                        </main>
                        </div>
   );
}