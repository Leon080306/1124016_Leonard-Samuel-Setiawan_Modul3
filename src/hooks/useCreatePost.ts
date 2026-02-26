import { useCallback } from "react";
import type { CreatePostPayload } from "../type";

export function useCreatePost() {
    return useCallback(async (payload: CreatePostPayload) => {
        const response = await fetch("http://localhost:5173/api/post", {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify({
                title: payload.title,
                content: payload.content,
                postStatus: "published"
            }),
        })

        const data = await response.json();
        if (response.status !== 200) {
            alert("Failed to create post: " + data.message);
            return false;
        }
        return true;
    }, [])
}