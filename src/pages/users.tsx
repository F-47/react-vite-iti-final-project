import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { getUsers } from "../services/users";

export default function Users() {
  const {
    data: users,
    isPending,
    isFetching,
    error,
    refetch,
  } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
    staleTime: 10000,
  });

  if (error instanceof Error)
    return <p className="text-red-600 font-semibold">Error: {error.message}</p>;

  return (
    <div className="p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
        <h1 className="text-3xl font-bold">
          Users List ({users?.length ?? 0})
        </h1>
        <button
          onClick={() => refetch()}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition cursor-pointer"
        >
          Refetch Data
        </button>
      </div>
      {isPending || isFetching ? (
        <p className="text-gray-600">Loading...</p>
      ) : !users || users.length === 0 ? (
        <p className="text-gray-600">No users found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((user) => (
            <div
              key={user.id}
              className="bg-white shadow-md rounded-lg p-5 hover:shadow-xl transition"
            >
              <h2 className="text-lg font-semibold mb-2">{user.name}</h2>
              <p className="text-gray-600 mb-1">{user.email}</p>
              <p className="text-gray-500 mb-4">{user.company?.name}</p>

              <Link
                to={`/users/${user.id}`}
                className="inline-block bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition text-sm font-medium"
              >
                View Details
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
