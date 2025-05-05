import { createBrowserRouter } from "react-router";
import RootLayout from "../Layouts/RootLayout";
import AllApps from "../Pages/AllApps";


const router = createBrowserRouter([
    {
        path:"/",
        Component:RootLayout,
        children:[
            {
                index:true,
                Component:AllApps,
                loader: () => fetch('/Apps.json'), 
            }
        ]
    }
])

export default router;