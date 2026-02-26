
import { useEffect, useMemo, useState } from "react";
import { useAppSelector } from "../hooks/useAppSelector"
import { Button, Card, CardActions, CardContent, CardHeader, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Divider, Typography } from "@mui/material";
import { LetterAvatar } from "../components/LetterAvatar";
import { Link, useNavigate } from "react-router";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import { usePosts } from "../hooks/usePosts";
import { useDeletePost } from "../hooks/useDeletePost";

export default function HomePage() {
    const { userInfo } = useAppSelector(state => state.auth);
    const [openConfirm, setOpenConfirm] = useState(false);
    const [deletePostId, setDeletePostId] = useState<string>("");
    const { posts: postList, reload, postState } = usePosts();
    const deletePost = useDeletePost();
    const navigate = useNavigate();

    useEffect(() => {
        if(postState !== "fulfilled") {
            reload();
        }
    }, [])

    const myPosts = useMemo(() => {
        return postList.filter(post => 
            post.userId === (userInfo?.id)).sort((a, b) => 
                new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }, [postList, userInfo])

    const handleDelete = async (postId: string) => {
        if(await deletePost(postId)) {
            reload();
            setOpenConfirm(false);
        }
    }

    if (postState === "loading" || postState === "pending") {
        return (
            <Typography sx={{ textAlign: "center", marginTop: 4 }}>
                Loading posts...
            </Typography>
        );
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
            gap: "57px"
        }}>
            {myPosts.map((post) => (
                <Card
                    key={post.id} sx={{
                        width: 443,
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
                    This action cannot be undone. Are you sure you want to delete this menu?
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