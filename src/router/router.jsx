import { createBrowserRouter } from "react-router";
import RootLayout from "../Layouts/RootLayout";
import AllApps from "../Pages/AllApps";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import AppDetails from "../Pages/AppDetails";


const router = createBrowserRouter([
    {
        path:"/",
        Component:RootLayout,
        children:[
            {
                index:true,
                Component:AllApps,
                loader: () => fetch('/Apps.json'), 
                hydrateFallbackElement: <p>loading</p>
            },
            {
                path:'/login',
                Component: Login
            },
            {
                path:'/register',
                Component:Register
            },
            {
                path:'/appDetails/:id',
                Component:AppDetails,
                loader: () => fetch('/Apps.json'),
                hydrateFallbackElement: <p>loading</p>
            },

        ]
    }
])

export default router;