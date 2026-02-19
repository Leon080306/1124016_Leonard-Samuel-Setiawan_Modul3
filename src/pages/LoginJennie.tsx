import { useState } from "react";
import { isEmail } from "../utils/isEmail";
// import { useAppDispatch } from "../hooks/useAppDispatch";
// import { authActions } from "../store/authSlice";
// import { useNavigate } from "react-router";
export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState('');
//   const dispatch = useAppDispatch();
//   const navigate = useNavigate();

  // const handleLogin = () => {
  //   const userInfo: UserInfo = {
  //     id: "123",
  //     name: "jennie",
  //     email: email || "user@test.com",
  //     role: "user"
  //   };

  //   dispatch(authActions.setUserInfo(userInfo));

  //   navigate("/");
  // };

  const login = async () => {
    if (!isEmail(email)) {
      alert('Format email salah!');
      return;
    }

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.status !== 200) {
        alert('Login Gagal: ' + (data.message || 'Cek email/password anda'));
        return;
      }

      console.log(data);

    //   dispatch(authActions.setUserInfo(data.user));

    //   alert('Login Berhasil!');
    //   navigate('/');

    } catch (error) {
      console.error("Fetch error:", error);
      alert('connection gagal');
    }
  }


  return (
    <div className="login-container">
      <div className="login-card">
        <h4>Login Forum</h4>
        <div className="input-group">
          <p>Email</p>
          <input
            type='text'
            value={email}
            placeholder="Masukkan email..."
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="input-group">
          <p>Password</p>
          <input
            type='password'
            value={password}
            placeholder="Masukkan password..."
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button className="btn-login" onClick={login}>Login</button>
      </div>
    </div>
  );
}