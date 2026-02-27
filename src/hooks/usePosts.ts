import { useCallback } from "react";
import { useAppDispatch } from "./useAppDispatch";
import { useAppSelector } from "./useAppSelector";
import { postActions } from "../store/postSlice";

export function usePosts() {
    const dispatch = useAppDispatch();
    const { postList, postState } = useAppSelector(s => s.post);
    
    const reload = useCallback(async () => {
        dispatch(postActions.setPostState("loading"));
        console.log("RELOADINGG");
        try {
            const response = await fetch("http://localhost:5173/api/post");
            if(response.status !== 200) {
                throw new Error("Failed to fetch posts");
            }
            const data = await response.json();
            dispatch(postActions.setPost(data.records));
        } catch {
            dispatch(postActions.setPostState("error"));
        }
    }, [dispatch]);

    return { posts: postList, reload, postState };
}