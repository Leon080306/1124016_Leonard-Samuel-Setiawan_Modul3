import { Alert, Button, Slide, Snackbar, TextField } from '@mui/material';
import Paper from '@mui/material/Paper';
import { isEmail } from '../utils/isEmail';
import { useState } from 'react';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { authActions } from '../store/authSlice';
import { useNavigate } from 'react-router';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showAlert, setShowAlert] = useState(false);

    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    const login = async () => {
        if (!isEmail(email)) {
            alert('Email is invalid');
            return;
        }

        const response = await fetch("http://localhost:5173/api/auth/login", {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            }),
        })

        const data = await response.json();
        if (response.status !== 200) {
            alert("Login failed: " + data.message);
            return;
        }

        setUserInfo();
        setShowAlert(true); 
    }

    const setUserInfo = async () => {
        const getuserInfo = await fetch("http://localhost:5173/api/auth/me", {
            method: "GET",
            headers: {
                "content-type": "application/json"
            },
        })
        const data = await getuserInfo.json();
        await dispatch(authActions.setUserInfo(data.user));
        setTimeout(() => {
            navigate("/");
        }, 1000)
    }

    return <div style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "90vh"
    }}>
        <Paper elevation={16} sx={{
            width: 450,
            height: 500,
            paddingBlock: 2,
            paddingInline: 4,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            borderRadius: 4
        }}>
            <div>
                <h1 style={{
                    textAlign: "center"
                }}>Login</h1>
                <div style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 24
                }}>
                    <TextField label="Enter email" variant="outlined" sx={{
                        width: "100%",
                    }} onChange={(e) => setEmail(e.target.value)} />
                    <TextField label="Enter Password" type="password" variant="outlined" sx={{
                        width: "100%",
                    }} onChange={(e) => setPassword(e.target.value)} />
                </div>
            </div>
            <Button variant="contained" sx={{
                marginBottom: 2,
                width: "100%",
                height: "40px",
                boxShadow: 8,
            }} onClick={login}>Login</Button>
        </Paper>
        <Snackbar
            sx={{ width: '100%' }}
            open={showAlert}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            TransitionComponent={(props) => <Slide {...props} direction="left" />}
        >
            <Alert variant="filled" severity="success" sx={{ width: '50%' }}>
                Login Successfully
            </Alert>
        </Snackbar>
    </div>
}