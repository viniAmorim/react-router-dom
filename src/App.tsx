import { Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import Navbar from './components/Navbar'
// import About from './components/About'
import NoMatch from './components/NoMatch'
import { AuthProvider } from './components/auth'
import { Profile } from './components/Profile'
import { RequireAuth } from './components/RequireAuth'
import { Login } from './components/Login'
import { Products } from './components/Products'
import { FeaturedProducts } from './components/FeaturedProducts'
import { NewProducts } from './components/NewProducts'
import { Users } from './components/Users'
import { UserDetails } from './components/UserDetails'
import { Admin } from './components/Admin'
import React from 'react'

const LazyAbout = React.lazy(() => import('./components/About'))

function App() {
  return (
  <AuthProvider>
    <Navbar />

    <Routes>
      <Route path='/' element={<Home /> } />
      <Route path='/login' element={<Login />} />
      <Route
        path='about'
        element={
          <React.Suspense fallback='Loading...'>
            <LazyAbout />
          </React.Suspense>
        }
      />
     
      <Route path='products' element={<Products />}>
        <Route index element={<FeaturedProducts />} />
        <Route path='featured' element={<FeaturedProducts />} />
        <Route path='new' element={<NewProducts />} />
      </Route>
      <Route path='users' element={<Users />}>
        <Route path=':userId' element={<UserDetails />} />
        <Route path='admin' element={<Admin />} />
      </Route>
      <Route
        path='/profile'
        element={
          <RequireAuth>
            <Profile />
          </RequireAuth>
        }
      />

      <Route path="*" element={<NoMatch />} />
    </Routes>
    </AuthProvider>

  )
}

export default App