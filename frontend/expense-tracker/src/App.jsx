import React from 'react'

import{
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
}from "react-router-dom"

import Login from './pages/Auth/Login';
import SignUp from './pages/Auth/SignUp';
import Home from './pages/Dashboard/Home';
import Income from './pages/Dashboard/Income'
import Expense from './pages/Dashboard/Expense'
import UserProvider from './context/userContext';
import {Toaster} from 'react-hot-toast';
 
const App=()=>
{
  return(
    <UserProvider>
    <div><Router>
      <Routes>
        <Route path="/" element={<Root/>}/>
        <Route path="/login" exact element={<Login/>}/>
        <Route path="/signUp" exact element={<SignUp/>}/>
        <Route path="/dashboard" exact element={<Home/>}/>
        <Route path="/income" exact element={<Income/>}/>
        <Route path="/expense" exact element={<Expense/>}/>
        </Routes></Router></div>
        <Toaster
          toastOptions={{
            className:"",
            style:{
              fontSize:'13px'
            },
          }}
          />
        </UserProvider>
)
}

export default App

const Root=()=>{
  //Check if tokem exists in localStorage
  const isAuthenticated=!!localStorage.getItem("token");

  //Redirect to login page if not authenticated
  return isAuthenticated?(
    <Navigate to="/dashboard"/>
  ):(
    <Navigate to="/login"/>
  )
};

// | Package              | Purpose                     |
// | -------------------- | --------------------------- |
// | react-icons        | Add icons easily            |
// | axios              | Make API calls              |
// | moment             | Format & manipulate dates   |
// | emoji-picker-react | Emoji picker for forms/chat |
// | react-router-dom   | Routing between pages       |
// | recharts           | Data visualization (charts) |
// | react-hot-toast    | Toast notifications         |

// | Component       | Purpose                                                       |
// | --------------- | ------------------------------------------------------------- |
// | `BrowserRouter` | Wraps your entire app to enable routing using browser history |
// | `Routes`        | Wraps all your `<Route>` components                           |
// | `Route`         | Defines a single route (path + component)                     |
// | `Navigate`      | Redirects to another route programmatically or conditionally  |
