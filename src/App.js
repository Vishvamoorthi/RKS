  import Login from "./PAGES/Login/Login";
  import Home from "./PAGES/Home/Home";
  import About from "./PAGES/About/About";
  import Blogs from "./PAGES/Blogs/Blogs";

 import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <div className="App">
                   <BrowserRouter>
            <Routes>
                <Route path="/"element={<Home/>}/>
                <Route path="/PAGES/About/About"element={<About/>}/>
                <Route path="/Blogs"element={<Blogs/>}/>
                <Route path="/Login"element={<Login/>}/>
            </Routes>
        </BrowserRouter> 
    </div>
  );
}

export default App;
