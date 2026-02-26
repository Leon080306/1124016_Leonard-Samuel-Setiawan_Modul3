import { useCallback } from "react";

export function useDeletePost() {
    return useCallback(async (payload: string) => {
        const response = await fetch("http://localhost:5173/api/post/" + payload, {
            method: "DELETE",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify({
                payload,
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