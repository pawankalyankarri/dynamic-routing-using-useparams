import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomePage from "./components/HomePage.tsx";
import Profile from './components/Profile.tsx'
import ProfilePage from './components/ProfilePage.tsx'
import Testing from "./components/Testing.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <div>Not Found</div>,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
    ],
  },

  {
    path : '/home',
    element : <HomePage/>
  },
  {
    path : "/testing",
    element : <Testing/>
  },
  {
    path : '/profile',
    element : <Profile/>,
    children : [
      {
    path : '/profile/:id',
    element : <ProfilePage/>
    }
    ]

  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
