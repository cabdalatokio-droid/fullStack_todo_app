import React from 'react'
import Header from './components/Header';
import { Route,Routes } from 'react-router';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

const App = () => {
  return (
    <div>
      <Header/>
      <Routes>
        <Route path="login" element={<LoginPage/>}/>
        <Route path="register" element={<RegisterPage/>}/>

      </Routes>

    </div>
  )
}

export default App