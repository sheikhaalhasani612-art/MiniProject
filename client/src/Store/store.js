import { configureStore } from "@reduxjs/toolkit";
import usersReducer from "../Features/userSlice";
import postsReducer from "../Features/postSlice";

export const store = configureStore({
  reducer: { 
    users: usersReducer, 
    posts: postsReducer },
});