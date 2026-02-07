import { createBrowserRouter } from "react-router-dom";
import Main from "../Layout/Main";
import Home from "../Pages/Home/Home";
import ChartsPage from "../Pages/ChartsPage";
import About from "../Pages/About/About";


const router = createBrowserRouter([
        {
                path:'/',
                element:<Main/>,
                children:[
                        {
                                path:"/",
                                element:<Home></Home>,
                        },
                        {
                                path:"/home",
                                element:<Home></Home>,
                        },
                        {
                                path:"/about",
                                element:<About></About>,
                        },
                       
                        {
                                path:"/dashboard",
                                element: <ChartsPage/> ,
                        },
                ]

}]);

export default router
