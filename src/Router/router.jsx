import { createBrowserRouter } from "react-router";
import { Root } from "./Root";
import { Home } from "../Home/home";
import { WishList } from "../WishList/wishList";
import { PhoneDetails } from "../Components/Home/PhoneDetails";
import Contact from "../Components/Contact/contact";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path:"/Favourite",
        element:<WishList/>
      },
      {
        path:"/Contact",
        element:<Contact/>
      },
      {
        path:"/:slug",
        element:<PhoneDetails/>,
        loader:({params})=>fetch(`https://openapi.programming-hero.com/api/phone/${params.slug}`)

      }
    ],
  },
]);

export default router;
