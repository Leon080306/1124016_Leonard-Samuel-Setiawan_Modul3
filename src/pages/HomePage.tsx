import { useEffect, useState } from "react";
import { useAppSelector } from "../hooks/useAppSelector"
import type { Post } from "../type"
import { Button, Card, CardActions, CardContent, CardHeader, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Divider, Typography } from "@mui/material";
import { LetterAvatar } from "../components/LetterAvatar";
import { Link, useNavigate } from "react-router";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';

export default function HomePage() {
    const { userInfo } = useAppSelector(state => state.auth);
    const [myPosts, setMyPosts] = useState<Post[]>([]);
    const [openConfirm, setOpenConfirm] = useState(false);
    const [deletePostId, setDeletePostId] = useState<string>("");
    const navigate = useNavigate();

    useEffect(() => {
        const getPosts = async () => {
            const getUserPosts = await fetch("http://localhost:5173/api/post", {
                method: "GET",
                headers: {
                    "content-type": "application/json"
                },
            })
            const data: { records: Post[] } = await getUserPosts.json();
            console.log(data.records);
            setMyPosts(data.records.filter(post =>
                post.userId === (userInfo?.id)
            ));
        }
        getPosts();
    }, [])

    const handleDelete = async (postId: string) => {
        const response = await fetch("http://localhost:5173/api/post/" + postId, {
            method: "DELETE",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify({
                postId,
            }),
        })

        const data = await response.json();
        if (response.status !== 200) {
            alert("Failed to create post: " + data.message);
            return;
        }

        setOpenConfirm(false);

        const getPosts = async () => {
            const getUserPosts = await fetch("http://localhost:5173/api/post", {
                method: "GET",
                headers: {
                    "content-type": "application/json"
                },
            })
            const data: { records: Post[] } = await getUserPosts.json();
            console.log(data.records);
            setMyPosts(data.records.filter(post =>
                post.userId === (userInfo?.id)
            ));
        }
        getPosts();
    }

    return <div style={{
        width: "100%",
        paddingInline: "24px"
    }}>
        <h1 style={{
            textAlign: "center"
        }}>Home Page</h1>

        <div className="header" style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
        }}>
            <h1>My Posts</h1>
            <Link to="/post/add">
                <Button variant="contained" startIcon={<AddIcon />}>Add Post</Button>
            </Link>
        </div>

        <div style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "start",
            gap: "48px",
        }}>
            {myPosts.map((post) => (
                <Card
                    key={post.id} sx={{
                        width: 450,
                        height: 200,
                        boxShadow: 5,
                        cursor: "pointer",
                        display: "flex",
                        flexDirection: "column",
                        paddingBottom: "2px"
                    }}
                    onClick={() => navigate(`/post/${post.id}`)}
                >
                    <CardHeader
                        avatar={
                            <LetterAvatar name={post.user.name} />
                        }
                        title={post.title}
                        subheader={post.user.name + " " + new Date(post.createdAt).toDateString()}
                    />
                    <Divider />
                    <CardContent>
                        <Typography variant="body2" sx={{
                            color: 'text.secondary',
                            maxHeight: "100px",
                            overflow: "auto"
                        }}>
                            {post.content}
                        </Typography>
                    </CardContent>
                    <CardActions sx={{
                        display: "flex",
                        alignItems: "end",
                        flex: "1",
                    }}>
                        <Button
                            size="small"
                            variant="contained"
                            onClick={(e) => {
                                e.stopPropagation();
                                navigate("/post/edit/" + post.id)
                            }}
                            startIcon={<EditIcon />}
                        >
                            Edit</Button>
                        <Button
                            size="small"
                            variant="contained"
                            onClick={(e) => {
                                e.stopPropagation();
                                setDeletePostId(post.id);
                                setOpenConfirm(true);
                            }}
                            startIcon={<DeleteIcon />}
                            sx={{
                                backgroundColor: "red"
                            }}
                        >
                            Delete</Button>
                    </CardActions>
                </Card>
            ))}
        </div>
        <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
            <DialogTitle>Delete Post?</DialogTitle>
            <DialogContent>
                <DialogContentText>
                    This action cannot be undone. Are you sure you want to delete this post?
                </DialogContentText>
            </DialogContent>
            <DialogActions>
                <Button onClick={() => setOpenConfirm(false)}>Cancel</Button>
                <Button variant="contained" color="error" onClick={() => handleDelete(deletePostId)}>
                    Delete
                </Button>
            </DialogActions>
        </Dialog>
    </div>
}