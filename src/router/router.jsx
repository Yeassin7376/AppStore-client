import { createBrowserRouter } from "react-router";
import RootLayout from "../Layouts/RootLayout";
import AllApps from "../Pages/AllApps";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import AppDetails from "../Pages/AppDetails";
import PrivateRouter from "../Provider/PrivateRouter";
import Loading from "../Components/Loading/Loading";
import Profile from "../Pages/Profile";
import ErrorPage from "../Pages/ErrorPage";
import Games from "../Pages/Games";


const router = createBrowserRouter([
    {
        path:"/",
        Component:RootLayout,
        children:[
            {
                index:true,
                Component:AllApps,
                loader: () => fetch('/Apps.json'), 
                hydrateFallbackElement: <Loading></Loading>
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
                path:'/games',
                Component:Games,
                loader: () => fetch('/Apps.json'), 
                hydrateFallbackElement: <Loading></Loading>
            },
            {
                path:'/appDetails/:id',
                element:(
                    <PrivateRouter>
                        <AppDetails></AppDetails>
                    </PrivateRouter>
                ),
                loader: () => fetch('/Apps.json'),
                hydrateFallbackElement: <Loading></Loading>
            },
            {
                path:'/profile',
                element:(
                    <PrivateRouter>
                        <Profile></Profile>
                    </PrivateRouter>
                )
            }
           

        ]
    },
    {
        path:'/*',
        element: <ErrorPage></ErrorPage>
    }
])

export default router;