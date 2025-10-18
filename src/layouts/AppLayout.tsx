import { useEffect } from "react";
import {
  Outlet,
  Link,
  useNavigate,
  useParams,
  useLocation,
} from "react-router-dom";

const links = [
  { label: "Home", link: "/" },
  { label: "Users", link: "/users" },
  { label: "Notes", link: "/notes" },
  { label: "Analytics", link: "/simple-analytics" },
  { label: "Weather Widget", link: "/weather-widget" },
];

export default function AppLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn) {
      navigate("/login");
    }
  }, [navigate]);

  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="fixed top-0 left-0 w-64 h-screen bg-white shadow-lg flex flex-col justify-between p-6">
        <div>
          <h2 className="text-2xl font-bold mb-8">Dashboard</h2>
          <nav className="flex flex-col gap-4">
            {links.map((link) => {
              const isActive =
                location.pathname === link.link ||
                (link.link !== "/" && location.pathname.startsWith(link.link));
              return (
                <Link
                  to={link.link}
                  key={link.label}
                  className={`px-3 py-2 rounded transition font-medium ${
                    isActive
                      ? "bg-blue-100 text-blue-700"
                      : "text-gray-700 hover:bg-blue-50 hover:text-blue-700"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
        <div>
          <button
            className="w-full cursor-pointer bg-red-600 text-white py-2 rounded-lg font-semibold hover:bg-red-700 transition"
            onClick={() => {
              localStorage.removeItem("isLoggedIn");
              navigate("/login");
            }}
          >
            Logout
          </button>
        </div>
      </aside>
      <main className="flex-1 p-8 ml-64">
        <Outlet />
      </main>
    </div>
  );
}
