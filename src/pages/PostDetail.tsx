import { useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import { Alert, Button } from "@mui/material";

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

    const navigate = useNavigate();

    const back = () => {
        navigate(-1);
    }

    useEffect(() => {
        const fetchDate = async () => {
            const response = await fetch(`/api/post/${id}`);
            const data = await response.json();
            setPost(data);
            if(!response.ok) {
                setPost(undefined);
                return;
            }
        }
        fetchDate();
    }, [id])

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