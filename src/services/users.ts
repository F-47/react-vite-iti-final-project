export type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
};

export type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};
export type TTodo = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

export async function getUsers(): Promise<User[]> {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  return response.json();
}

export async function getUser(id: string): Promise<User> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  if (!res.ok) throw new Error("User not found");
  return res.json();
}

export async function getPosts(): Promise<Post[]> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts`);
  if (!res.ok) throw new Error("Posts not found");
  return res.json();
}

export async function getUserPosts(userId: string): Promise<Post[]> {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
  );
  if (!res.ok) throw new Error("Posts not found");
  return res.json();
}

export async function getTodos(): Promise<TTodo[]> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/todos`);
  if (!res.ok) throw new Error("Posts not found");
  return res.json();
}

export async function getUserTodos(userId: string): Promise<TTodo[]> {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/todos?userId=${userId}`
  );
  if (!res.ok) throw new Error("Posts not found");
  return res.json();
}
