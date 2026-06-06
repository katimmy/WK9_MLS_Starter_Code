import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../reducers/authSlice";
import threadReducer from "../reducers/threadListSlice";
import currentThreadReducer from "../reducers/currentThreadSlice";
import commentReducer from "../reducers/commentSlice";
import themeReducer from "../reducers/themeSlice";
import subredditReducer from "../reducers/subredditSlice";
import aiReducer from "../reducers/aiSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    threads: threadReducer,
    currentThread: currentThreadReducer,
    comments: commentReducer,
    theme: themeReducer,
    subreddits: subredditReducer,
    ai: aiReducer,
  },
});
