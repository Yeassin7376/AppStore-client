import { createBrowserRouter } from "react-router";
import RootLayout from "../Layouts/RootLayout";
import AllApps from "../Pages/AllApps";
import Login from "../Pages/Login";
import Register from "../Pages/Register";


const router = createBrowserRouter([
    {
        path:"/",
        Component:RootLayout,
        children:[
            {
                index:true,
                Component:AllApps,
                loader: () => fetch('/Apps.json'), 
            },
            {
                path:'/login',
                Component: Login
            },
            {
                path:'/register',
                Component:Register
            }
        ]
    }
])

export default router;