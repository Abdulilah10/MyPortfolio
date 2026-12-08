import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import Services from './pages/Services'
import References from './pages/References'
import Contact from './pages/Contact'

import SignUp from './pages/SignUp'
import SignIn from './pages/SignIn'
import ProtectedRoute from './components/ProtectedRoute'

import AdminDashboard from './pages/AdminDashboard'

import UsersList from './pages/admin/UsersList'
import AddUser from './pages/admin/AddUser'
import EditUser from './pages/admin/EditUser'

import ProjectsList from './pages/admin/ProjectsList'
import AddProject from './pages/admin/AddProject'
import EditProject from './pages/admin/EditProject'

import ServicesList from './pages/admin/ServicesList'
import AddService from './pages/admin/AddService'
import EditService from './pages/admin/EditService'

import ReferencesList from './pages/admin/ReferencesList'
import AddReference from './pages/admin/AddReference'
import EditReference from './pages/admin/EditReference'

import logo from './assets/logo.webp'
import './App.css'

function App() {

  const [token, setToken] = useState(
    () => localStorage.getItem("token")
  )

  function handleSignIn(newToken) {
    setToken(newToken)
  }

  function handleSignOut() {
    localStorage.removeItem("token")
    setToken(null)
  }

  function isAuthenticated() {
    if (!token) return false

    try {
      const payload = JSON.parse(
        atob(token.split(".")[1]
          .replace(/-/g, "+")
          .replace(/_/g, "/"))
      )

      return payload.exp * 1000 > Date.now()

    } catch {
      return false
    }
  }

  function protect(component) {
    return (
      <ProtectedRoute token={token}>
        {component}
      </ProtectedRoute>
    )
  }

  return (
    <BrowserRouter>
      <header>
        <nav className="navbar">

          <Link to="/" className="logo">
            <img src={logo} alt="Abdulilah Ahmedin Logo" />
          </Link>

          <div className="nav-links">

            <Link to="/">Home</Link>
            <Link to="/about">About Me</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/services">Services</Link>
            <Link to="/references">References</Link>
            <Link to="/contact">Contact Me</Link>

            {isAuthenticated() ? (
              <>
                <Link to="/admin">Admin Dashboard</Link>

                <Link to="/signin" onClick={handleSignOut}>
                  Sign Out
                </Link>
              </>
            ) : (
              <>
                <Link to="/signup">Sign Up</Link>
                <Link to="/signin">Sign In</Link>
              </>
            )}

          </div>
        </nav>
      </header>

      <Routes>

        {/* Public Routes */}

        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/services" element={<Services />} />
        <Route path="/references" element={<References />} />
        <Route path="/contact" element={<Contact />} />

        {/* Authentication Routes */}

        <Route path="/signup" element={<SignUp />} />

        <Route
          path="/signin"
          element={<SignIn onSignIn={handleSignIn} />}
        />

        {/* Protected Admin Dashboard */}

        <Route
          path="/admin"
          element={protect(<AdminDashboard />)}
        />

        {/* Protected User Routes */}

        <Route
          path="/admin/users"
          element={protect(<UsersList />)}
        />

        <Route
          path="/admin/users/add"
          element={protect(<AddUser />)}
        />

        <Route
          path="/admin/users/edit/:id"
          element={protect(<EditUser />)}
        />

        {/* Protected Project Routes */}

        <Route
          path="/admin/projects"
          element={protect(<ProjectsList />)}
        />

        <Route
          path="/admin/projects/add"
          element={protect(<AddProject />)}
        />

        <Route
          path="/admin/projects/edit/:id"
          element={protect(<EditProject />)}
        />

        {/* Protected Service Routes */}

        <Route
          path="/admin/services"
          element={protect(<ServicesList />)}
        />

        <Route
          path="/admin/services/add"
          element={protect(<AddService />)}
        />

        <Route
          path="/admin/services/edit/:id"
          element={protect(<EditService />)}
        />

        {/* Protected Reference Routes */}

        <Route
          path="/admin/references"
          element={protect(<ReferencesList />)}
        />

        <Route
          path="/admin/references/add"
          element={protect(<AddReference />)}
        />

        <Route
          path="/admin/references/edit/:id"
          element={protect(<EditReference />)}
        />

      </Routes>
    </BrowserRouter>
  )
}

export default App