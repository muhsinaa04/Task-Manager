import './App.css'
import Sign from './signup'
import Home from './home'
import Profile from './profile'
import GoogleSuccess from './GoogleSuccess'
import { Route, BrowserRouter as Router, Routes, Link } from 'react-router-dom'
import Admin from './Admin'
import Login from './login'
import Layout from './layout'
import AdminRoute from '../components/adminRoutes'
import ForgotPassword from './forgotPassword'
import ResetPassword from './resetPassword'

function App() {

  return (
    <>
      <Router>
        <Routes>

          <Route index element={<Sign />} />
          <Route path='/login' element={<Login />} />

          <Route path='/' element={<Layout />}>

            <Route path='/home' element={<Home />} />
            <Route path='/profile' element={<Profile />} />
            <Route path="/google-success" element={<GoogleSuccess />} />
            <Route element={<AdminRoute />}>
              <Route path="/admin" element={<Admin />} />
            </Route>

          </Route>
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />

        </Routes>
      </Router>
    </>
  );
}

export default App
