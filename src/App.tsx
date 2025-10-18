import { Provider } from "react-redux";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import AppLayout from "./layouts/AppLayout";
import AuthLayout from "./layouts/AuthLayout";
import Home from "./pages/home";
import Login from "./pages/login";
import Notes from "./pages/notes";
import SimpleAnalytics from "./pages/simpleAnalytics";
import UserDetails from "./pages/user";
import Users from "./pages/users";
import WeatherWidget from "./pages/weatherWidget";
import { store } from "./store";

const router = createBrowserRouter([
  {
    path: "/login",
    element: <AuthLayout />,
    children: [{ index: true, element: <Login /> }],
  },
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { path: "", element: <Home /> },
      { path: "users", element: <Users /> },
      { path: "users/:id", element: <UserDetails /> },
      { path: "notes", element: <Notes /> },
      { path: "simple-analytics", element: <SimpleAnalytics /> },
      { path: "weather-widget", element: <WeatherWidget /> },
    ],
  },
]);

export default function App() {
  return (
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  );
}
