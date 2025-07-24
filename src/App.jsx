import "./App.css";
import Home from "./Home/Home";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Layout from "./Layout/Layout";
import About from "./About/About";
import Portfolio from "./Portfolio/Portfolio";
import Contact from "./Contact/Contact";


function App() {

 const router = createBrowserRouter(
    [{
      path: "",
      element: <Layout />,
      children: [
        {
          path: "",
          element: <Home />,
        },
        {
          path: "about",
          element: <About />,
        },
        {
          path: "portfolio",
          element: <Portfolio />,
        },
        {
          path: "contact",
          element: <Contact />,
        }

      ],
    }]
  )

  return (
    <div className="App">
      <RouterProvider router={router}/>
    </div>
       
     

  );
}

export default App;