/* eslint-disable react-hooks/set-state-in-effect */
import { useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import { Alert, Button } from "@mui/material";
import { usePosts } from "../hooks/usePosts";

type Post = {
    content: string
    createdAt: string
    deletedAt: string
    id: string
    status: string
    title: string
    updatedAt: string
    user: {
        name: string
    }
    userId: string
}

export default function PostDetail() {
    const { id } = useParams();
    const [post, setPost] = useState<Post>();
    const { posts } = usePosts();

    const navigate = useNavigate();

    const back = () => {
        navigate(-1);
    }

    useEffect(() => {
        const currentPost = posts.find(post => post.id === id);
        if(!currentPost) return;
        setPost(currentPost);
    }, [id]);

    if(!post) {
        setTimeout(() => {
            navigate(-1);
        }, 3000)
        return <div>
            <Alert severity="error">Post not Found</Alert>
            <br />
            <Button variant="contained" onClick={back}>Back</Button>
        </div>;
    }

    return <div>
        <h1>{post.title}</h1>
        <Button variant="contained" onClick={back}>Back</Button>
    </div>
}