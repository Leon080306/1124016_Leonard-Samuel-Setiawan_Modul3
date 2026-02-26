import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { AsyncDataState, Post } from "../type"

export type PostState = {
    postList: Post[];
    postState: AsyncDataState;
}

const initialState: PostState = {
    postList: [],
    postState: 'pending'
}

export const postSlice = createSlice({
    name: "post",
    initialState,
    reducers: {
        setPost: (state, action: PayloadAction<Post[]>) => {
            state.postList = action.payload
            state.postState = 'fulfilled'
        },
        setPostState: (state, action: PayloadAction<AsyncDataState>) => {
            state.postState = action.payload
        }
    }
})

export const postActions = postSlice.actions;
export const postReducer = postSlice.reducer;