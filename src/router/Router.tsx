import { createBrowserRouter } from "react-router-dom";
import NotFound from "../component/NotFound";
import Home from "../component/Home";
import About from "../component/About";
import BT6_layout from "../component/BT6_layout";
import Register from "../component/Register";
import Contact from "../component/Contact";
import Login from "../component/Login";

export const router = createBrowserRouter([
    {
        path: '/',
        element: <BT6_layout />,
        children: [
            {path: '', element: <Home />},
            {path: 'about', element: <About />},
            {path: 'contact', element: <Contact />},
            {path: 'register', element: <Register />},
            {path: 'login', element: <Login />},
            {path: '*', element: <NotFound />},
        ]
    }
]);
