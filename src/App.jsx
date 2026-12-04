import React from "react";
import Nav from "./component/Nav";
import { BrowserRouter, Routes, Route, Link, createBrowserRouter, RouterProvider } from "react-router"
import Home from "./component/Home";
import About from "./component/About"
import Layout from "./component/Layout";
import Products from "./component/Products";
import Trending from "./component/Randoms"
import AOS from "aos";
import "aos/dist/aos.css";
import Randoms from "./component/Randoms";

function App() {

  const Routing = createHashRouter([
    {
      path: "/", element: <Layout />, children: [
        { index: true, element: <Home /> },
        { path: "/about", element: <About /> },
        { path: "/products", element: <Products /> },
        { path: "/randoms", element: <Randoms /> },

      ]
    },
  ]);
  React.useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 800,
      easing: "easy-in-sine",
      delay: 100,
    });
    AOS.refresh();
  }, []);

  return (
    <RouterProvider router={Routing}>
      <Layout></Layout>
    </RouterProvider>
  );

}
export default App