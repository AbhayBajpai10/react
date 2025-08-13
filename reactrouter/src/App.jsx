import { Route, Routes, Link } from "react-router";
import Home from "./Home";
import About from "./About";
import Navbar from "./Navbar";
import Login from "./Login";
import Page404 from "./Page404";
import College from "./College";
import Student from "./Student";
import Depart from "./Depart";
import Collegedata from "./Collegedata";
import Userlist from "./Userlist";
import Userdetail from "./Userdetail";
// BrowserRouter:- This component enables client-side routing using the
// browser's history API.

// Routes:- It's responsible for rendering the appropriate component
// based on the current URL

// Route:- Each Route component defines a path and the corresponding
// component to render when that path is matched.

// Link:- A link for navigate from I page to other page

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        
        {/* this is react router optional segment wherre LIST is option segment  */}
        <Route path="/users/list?" element={<Userlist/>} />
        <Route path="/users/:id/:name?" element={<Userdetail />} />
      

        {/* <Route path="user">
        router prefixes
            <Route path="/user/login" element={<Login />} />
            <Route path="/user/signup" element={<Login />} />
        </Route> */}

        <Route path="/college" element={<College />}>
          {/* Child routes - relative paths */}
          <Route path="student" element={<Student />} />
          <Route path="department" element={<Depart />} />
          <Route path="data" element={<Collegedata />} />
        </Route>
        <Route path="/*" element={<Page404 />} />
      </Routes>
    </>
  );
}

export default App;
