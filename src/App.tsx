import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AuthLayout from "./layouts/AuthLayout";
import AppLayout from "./layouts/AppLayout";
import Login from "./pages/login";
import Users from "./pages/users";
import UserDetails from "./pages/user";
import Home from "./pages/home";
import "./App.css";
import { Provider } from "react-redux";
import { store } from "./store";
import Notes from "./pages/notes";
import SimpleAnalytics from "./pages/simpleAnalytics";
import WeatherWidget from "./pages/weatherWidget";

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
