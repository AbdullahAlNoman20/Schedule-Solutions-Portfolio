import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Root from "../Root";
import Home from "../Pages/Home/Home";
import Blog from "../Pages/Blog/Blog";
import Contact from "../Pages/Contact/Contact";
import Workflow from "../Pages/Workflow/Workflow";
import Error from "../Pages/Error/Error";
import LifeWithUs from "../Pages/Life With Us/LifeWithUs";
import About from "../Pages/About/About";
import Careers from "../Pages/Careers/Careers";
import SingleBlog from "../Pages/Blog/SingleBlog";
import AllBlog from "../Pages/Blog/AllBlog";
import CustomerSupport from "../Pages/Customer Support/CustomerSupport";
import Telemarketing from "../Pages/Customer Support/Telemarketing";
// import BackOfficeSupport from "../Pages/Back Office Support/BackOfficeSupport";
import VirtualAssistant from "../Pages/Virtual Assistant/VirtualAssistant";
import BackOfficeSupport from "../Pages/Back Office Support/BackOfficeSupport";
import DigitalMarketingSupport from "../Pages/Digital Marketing Support/DigitalMarketingSupport";


const AppRoute = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    // errorElement: <Error></Error>,
    children:[
        {
            path:'/',
            element: <Home></Home>
        },
        {
            path:'/how_we_deliver_excellence',
            element: <Workflow></Workflow>
        },
        {
            path:'/life_with_Us',
            element: <LifeWithUs></LifeWithUs>
        },
        {
            path:'/blog',
            element: <Blog></Blog>
        },
        {
            path:'/blog/:id',
            element: <SingleBlog></SingleBlog>,
            loader:()=>fetch(`/Blog.json`)

        },
        {
            path:'/contact_us',
            element: <Contact></Contact>
        },
        {
            path:'/career',
            element: <Careers></Careers>
        },
        {
            path:'/about_us',
            element: <About></About>
        },
        {
            path:'/customer_support',
            element: <CustomerSupport></CustomerSupport>
        },
        {
            path:'/telemarketing_sales',
            element: <Telemarketing></Telemarketing>
            
        },
        {
            path:'/virtual_assistant',
            element: <VirtualAssistant></VirtualAssistant>
        },
        {
            path:'/back_office_support',
            element: <BackOfficeSupport></BackOfficeSupport>
        },
        {
            path:'/digital_marketing_support',
            element: <DigitalMarketingSupport></DigitalMarketingSupport>
        },
        
    ]
  },
]);

export default AppRoute;