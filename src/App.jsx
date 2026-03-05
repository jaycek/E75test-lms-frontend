import React from 'react'
import { BrowserRouter as Router,Routes,Route,Link,Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
// import Users from './pages/Users'
import UserDashboard from './pages/UserDashboard'
import Signup from './pages/Signup-old'
import ProtectedRoute  from './components/ProtectedRoute'
const App = () => {
  return (
    <Router>
      <nav className='navbar navbar-expand-lg navbar-dark bg-dark'>
        <div className="container-fluid">
          <ul className='navbar-nav'>
            <li className='nav-item'>
                <Link className='nav-link' to="/">Home</Link>
            </li>
            <li className='nav-item'>
                <Link className='nav-link' to="/users">Users</Link>
            </li>
             <li>
           
            <Link className='nav-link' to="/signup">Signup</Link>
          
            </li>
            <li>
           
            <Link className='nav-link' to="/login">Login</Link>
          
            </li>
         

          </ul>
        </div>
      </nav>

      <Routes>
        <Route  path='/' element={<Home /> }/>
        <Route  path='/signup' element={ <Signup />}/>
        <Route  path='/login' element={ <Login />}/>
        {/* Protected Route */}
        <Route  path='/users' 
        element={
            <ProtectedRoute>
              <UserDashboard />
            </ProtectedRoute>
        }
        
        />
        
      </Routes>

    </Router>
  )
}

export default App