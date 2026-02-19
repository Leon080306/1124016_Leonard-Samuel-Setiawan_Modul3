import { AppBar, Box, Button, Stack, Toolbar, Typography } from "@mui/material";
import type { PropsWithChildren } from "react";
import { Link } from "react-router";
import { useAppSelector } from "../hooks/useAppSelector";
import { LetterAvatar } from "./LetterAvatar";
import { useAppDispatch } from "../hooks/useAppDispatch";
import { authActions } from "../store/authSlice";

export function Layout(props: PropsWithChildren) {
    const userInfo = useAppSelector(state => state.auth.userInfo);
    const dispatch = useAppDispatch();

    const pages = [
        {
            name: "Home",
            path: "/"
        },
        {
            name: "Posts",
            path: "/post"
        },
    ];

    const logout = async () => {
        await dispatch(authActions.setUserInfo(undefined));
    }

    return <Stack>
        <AppBar position="static">
            <Toolbar>
                <Box display="flex" justifyContent="space-between" flexGrow={1}>
                    <Box
                        display="flex"
                        justifyContent="start"
                        alignItems="center"
                        gap="12px"
                        width="30%"
                    >
                        {userInfo && (
                            <>
                                <Link
                                    to="/"
                                    style={{
                                        textDecoration: "none"
                                    }}
                                >
                                    <LetterAvatar name={userInfo.name} />
                                </Link>
                                <Typography
                                    sx={{
                                        color: "white"
                                    }}
                                >
                                    {userInfo.name}
                                </Typography>
                            </>
                        )}
                    </Box>
                    <nav style={{
                        display: "flex",
                        justifyContent: "center",
                        width: "30%"
                    }}>
                        {userInfo && pages.map((page) => (
                            <Link to={page.path} key={page.name}>
                                <Button variant="text" sx={{
                                    color: "white",
                                    width: "100px",
                                    "&:hover": {
                                        backgroundColor: "rgba(255,255,255,0.1)",
                                    },
                                }}><b>{page.name}</b></Button>
                            </Link>
                        ))}
                    </nav>
                    <Box display="flex" justifyContent="end" width="30%">
                        {!userInfo ? <Link to="/login">
                            <Button variant="contained" sx={{
                                color: "#1976d2",
                                backgroundColor: "white",
                                width: "100px"
                            }}><b>Login</b></Button>
                        </Link> : (
                            <Button variant="contained" sx={{
                                color: "#1976d2",
                                backgroundColor: "white",
                                width: "100px"
                            }} onClick={logout}><b>Logout</b></Button>
                        )}
                    </Box>
                </Box>
            </Toolbar>
        </AppBar>
        {props.children}
    </Stack>
}