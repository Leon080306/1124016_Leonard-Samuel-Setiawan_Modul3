import { Alert, Button, Paper, Slide, Snackbar, TextField } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router";

export default function AddPost() {
    const [showAlert, setShowAlert] = useState(false);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const navigate = useNavigate();

    const addPost = async () => {
        const postStatus = "published";

        const response = await fetch("http://localhost:5173/api/post", {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify({
                title,
                content,
                postStatus
            }),
        })

        const data = await response.json();
        if (response.status !== 200) {
            alert("Failed to create post: " + data.message);
            return;
        }

        setShowAlert(true);
        setTimeout(() => {
            navigate("/");
        }, 1000)
    }

    return <div>
        <div style={{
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
                    }}>Create Post</h1>
                    <div style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 24
                    }}>
                        <TextField label="Enter post title" variant="outlined" sx={{
                            width: "100%",
                        }} onChange={(e) => {
                            { setTitle(e.target.value) }
                        }} />
                        <TextField
                            id="filled-multiline-static"
                            label="Content"
                            multiline
                            rows={4}
                            variant="outlined"
                            onChange={(e) => {
                                { setContent(e.target.value) }
                            }}
                        />
                    </div>
                </div>
                <Button variant="contained" sx={{
                    marginBottom: 2,
                    width: "100%",
                    height: "40px",
                    boxShadow: 8,
                }} onClick={addPost}>Create Post</Button>
            </Paper>
            <Snackbar
                sx={{ width: '100%' }}
                open={showAlert}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                TransitionComponent={(props) => <Slide {...props} direction="left" />}
            >
                <Alert variant="filled" severity="success" sx={{ width: '50%' }}>
                    Post successfully created
                </Alert>
            </Snackbar>
        </div>
    </div>
}