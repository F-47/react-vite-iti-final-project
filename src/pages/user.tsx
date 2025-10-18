import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { getUserPosts, getUser, getUserTodos } from "../services/users";

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

export default function UserDetails() {
  const { id } = useParams();
  const userId = id as string;

  const {
    data: user,
    isPending,
    error,
  } = useQuery({
    queryKey: ["users", userId],
    queryFn: () => getUser(userId),
  });

  const {
    data: posts,
    isPending: isPostsPending,
    error: postsError,
  } = useQuery({
    queryKey: ["posts", userId],
    queryFn: () => getUserPosts(userId),
  });

  const {
    data: todosData,
    isPending: isTodosPending,
    error: todosError,
  } = useQuery({
    queryKey: ["todos", userId],
    queryFn: () => getUserTodos(userId),
  });

  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    if (todosData) {
      const saved = localStorage.getItem(`todos-${userId}`);
      if (saved) {
        setTodos(JSON.parse(saved));
      } else {
        setTodos(todosData);
      }
    }
  }, [todosData, userId]);

  useEffect(() => {
    if (todos.length > 0) {
      localStorage.setItem(`todos-${userId}`, JSON.stringify(todos));
    }
  }, [todos, userId]);

  const toggleTodo = (todoId: number) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === todoId ? { ...t, completed: !t.completed } : t))
    );
  };

  if (isPending || isPostsPending || isTodosPending)
    return <p className="text-gray-600">Loading...</p>;

  if (error instanceof Error)
    return <p className="text-red-600 font-semibold">Error: {error.message}</p>;

  if (!user) return <p className="text-gray-600">No user found.</p>;

  return (
    <div className="p-6 space-y-6">
      <Link to="/users" className="text-blue-600 hover:underline font-medium">
        &larr; Back to Users
      </Link>
      <div className="bg-white shadow-md rounded-lg p-6 space-y-3 mt-10">
        <h1 className="text-2xl font-bold mb-2">{user.name}</h1>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
        <p>
          <strong>Username:</strong> {user.username}
        </p>
        <p>
          <strong>Phone:</strong> {user.phone}
        </p>
        <p>
          <strong>Website:</strong>{" "}
          <a
            href={`https://${user.website}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            {user.website}
          </a>
        </p>

        {user.company && (
          <div className="mt-4">
            <h3 className="text-lg font-semibold mb-1">Company</h3>
            <p>{user.company.name}</p>
            <p className="text-gray-500">{user.company.catchPhrase}</p>
          </div>
        )}

        {user.address && (
          <div className="mt-4">
            <h3 className="text-lg font-semibold mb-1">Address</h3>
            <p>
              {user.address.street}, {user.address.city}
            </p>
            <p className="text-gray-500">{user.address.zipcode}</p>
          </div>
        )}
      </div>
      <div className="bg-white shadow-md rounded-lg p-6 space-y-4 my-10">
        <h1 className="text-2xl font-bold mb-2">User Posts</h1>
        {postsError instanceof Error && (
          <p className="text-red-600 font-semibold">
            Error: {postsError.message}
          </p>
        )}
        {posts && posts.length > 0 ? (
          <div className="space-y-4">
            {posts.map((post) => (
              <div key={post.id} className="border-b pb-3">
                <h3 className="text-lg font-semibold">{post.title}</h3>
                <p className="text-gray-600">{post.body}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600">No posts found for this user.</p>
        )}
      </div>
      <div className="bg-white shadow-md rounded-lg p-6 space-y-4">
        <h1 className="text-2xl font-bold mb-2">Todos</h1>
        {todosError instanceof Error && (
          <p className="text-red-600 font-semibold">
            Error: {todosError.message}
          </p>
        )}
        {todos && todos.length > 0 ? (
          <ul className="space-y-2">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className={`flex items-center justify-between p-2 border rounded cursor-pointer transition ${
                  todo.completed
                    ? "bg-green-100 text-green-700 line-through"
                    : "hover:bg-gray-100"
                }`}
                onClick={() => toggleTodo(todo.id)}
              >
                {todo.title}
                <span
                  className={`w-4 h-4 rounded-full border ${
                    todo.completed ? "bg-green-600" : "border-gray-400"
                  }`}
                ></span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-600">No todos found for this user.</p>
        )}
      </div>
    </div>
  );
}
