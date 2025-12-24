import { useState } from 'react'
import './App.css' 
import Layout from './Components/Layout/Layout';
import Home from './Components/Home/Home';
import MealDetails from './Components/MealDetails/MealDetails';
import NotFound from './Components/NotFound/NotFound';

import { createHashRouter, RouterProvider } from "react-router-dom";

const router = createHashRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "mealDetails", element: <MealDetails /> },
    ],
  },
  { path: "*", element: <NotFound /> },
]);



function App() {

  return (
    <>
    <RouterProvider router={router}></RouterProvider>
    </>
  )
}

export default App
