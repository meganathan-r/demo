import { combineReducers } from "@reduxjs/toolkit";
import authReducer from "../store/authentication/authentication";

const appReducer = combineReducers({
  authentication: authReducer,
});

export type RootState = ReturnType<typeof appReducer>;

export default appReducer;
