import { useQuery } from "@tanstack/react-query";
import { getUsers, getPosts, getTodos } from "../services/users";

interface User {
  id: number;
  name: string;
  username: string;
}

interface Post {
  userId: number;
}

interface Todo {
  userId: number;
  completed: boolean;
}

export default function Dashboard() {
  const { data: users } = useQuery<User[]>({
    queryKey: ["users"],
    queryFn: getUsers,
  });
  const { data: posts } = useQuery<Post[]>({
    queryKey: ["posts"],
    queryFn: getPosts,
  });
  const { data: todos } = useQuery<Todo[]>({
    queryKey: ["todos"],
    queryFn: getTodos,
  });

  if (!users || !posts || !todos)
    return <p className="p-6 text-gray-600">Loading...</p>;

  const totalUsers = users.length;

  const postsCount = users.map((u) => ({
    user: u,
    count: posts.filter((p) => p.userId === u.id).length,
  }));

  const todosCount = users.map((u) => {
    const userTodos = todos.filter((t) => t.userId === u.id);
    return {
      user: u,
      completed: userTodos.filter((t) => t.completed).length,
    };
  });

  const mostPosts = postsCount.reduce(
    (prev, curr) => (curr.count > prev.count ? curr : prev),
    postsCount[0]
  );
  const fewestPosts = postsCount.reduce(
    (prev, curr) => (curr.count < prev.count ? curr : prev),
    postsCount[0]
  );
  const mostTodos = todosCount.reduce(
    (prev, curr) => (curr.completed > prev.completed ? curr : prev),
    todosCount[0]
  );
  const fewestTodos = todosCount.reduce(
    (prev, curr) => (curr.completed < prev.completed ? curr : prev),
    todosCount[0]
  );

  const stats = [
    { label: "Total Users", value: totalUsers },
    {
      label: `Most Posts`,
      value: `${mostPosts.user.username} (${mostPosts.count})`,
    },
    {
      label: `Fewest Posts`,
      value: `${fewestPosts.user.username} (${fewestPosts.count})`,
    },
    {
      label: `Most Completed Todos`,
      value: `${mostTodos.user.username} (${mostTodos.completed})`,
    },
    {
      label: `Fewest Completed Todos`,
      value: `${fewestTodos.user.username} (${fewestTodos.completed})`,
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold mb-4">Analytics</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((s) => (
          <div
            key={s.label}
            className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition flex flex-col justify-center items-center"
          >
            <h2 className="text-lg font-semibold text-gray-700 mb-2">
              {s.label}
            </h2>
            <p className="text-2xl font-bold text-blue-600">{s.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
