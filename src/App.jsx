import React from "react";
import './App.css'
import { Route, Routes } from "react-router-dom";
// import Footer from './components/Footer'
// import Header from './components/Header'
// import Cards from './components/Cards'
import Home from './pages/Home'
import AboutPage from "./pages/AboutPage";

function App() {

  return (
    <>
      <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<AboutPage/>}/>
      {/* <Route path="/header" element={<Header/>}/> */}
      {/* <Route path="/cards" element={<Cards/>}/> */}

    </Routes>
    </>
  )
}

export default App
