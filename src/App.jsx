import { useState } from 'react'
import Login from './Login.jsx';
import Dashboard from './Dashboard.jsx';

function App() {

  const [token, setToken] = useState(localStorage.getItem("token"));

  return (
    <>
      {token ? <Dashboard /> : <Login />}
    </>
  )
}

export default App
