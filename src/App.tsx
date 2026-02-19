import { useState } from 'react'
import { isEmail } from './utils/isEmail';
// import { PostList } from './pages/PostsList';  

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const login = async () => {
    if(!isEmail(email)) {
      alert('Email is invalid');
      return;
    }

    const response = await fetch("http://localhost:5173/api/auth/login", {
      method :"POST",
      headers: {
        "content-type": "application/json"
      },
      body: JSON.stringify({ 
          email, 
          password 
        }
      ),
    })

    if(response.status !== 200) {
      const data = await response.json();
      alert("Login failed: " + data.message);
      return;
    }

    setIsLoggedIn(true);
  }

  const logout = () => {
    setIsLoggedIn(false);
    setEmail("");
    setPassword("");
  }

  if(isLoggedIn) {
    return <div>
      <h1>Hello {email.split('@')[0]}</h1>
      {/* <PostList /> */}
      <br />
      <button onClick={logout}>Logout</button>
    </div>
  }

  return (
    <>
      <div>
        <h4>Login</h4>
        <div>
          <p>Email</p>
          <input type="email"
            value = {email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <p>Password</p>
          <input type="password" 
            value = {password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button onClick={login}>Login</button>
        <br />
        <div>Email: {email}</div>
        <div>Password: {password}</div>
      </div>
    </>
  )
}

export default App
