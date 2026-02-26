import { useCallback } from "react";
import type { EditPostPayload } from "../type";

export function useEditPost() {
    return useCallback(async (payload: EditPostPayload) => {
        const response = await fetch("http://localhost:5173/api/post/" + payload.postId, {
            method: "PUT",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify({
                title: payload.title,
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