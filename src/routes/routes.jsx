import { createBrowserRouter } from "react-router-dom";
import Splash from "../pages/splash/Splash";
import Signup from "../pages/signup/Signup";
import Login from "../pages/login/Login";
import Forget from "../pages/forget/Forget";
import Verification from "../pages/verification/Verification";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Splash />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/forget",
    element: <Forget />,
  },
  {
    path: "/verification",
    element: <Verification />,
  },
]);

export default router;
