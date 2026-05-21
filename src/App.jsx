import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import RightSideBar from "./component/RightSideBar";
import CreateNew from "./component/CreateNew";
import MainPage from "./component/MainPage";
import About from "./component/About";
import Shop from "./component/Shop";
import Product from "./component/Product";
import Navbar from "./Navbar";
import Nested from "./Nested";

const App = () => {
  return (
    <div>
  
    <BrowserRouter>
      <Routes>
      
        <Route path="/" element={<RightSideBar />} />
        <Route path="/create" element={<CreateNew />} />
        <Route path="/main" element={<MainPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/shop" element={<Shop />} >
       
        </Route>
        <Route path="/pd/:id" element={<Product />} >
         <Route path="nested" element={<Nested />}></Route>
        </Route>
      </Routes>
    </BrowserRouter>
     </div>
  );
};

export default App;
