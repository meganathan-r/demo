import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../../reducers/rootReducers";
import type { RolesAndPrivilegeRegistry } from "../../privilege/utils /privilege-config";

type User = {
  id: string;
  name?: string;
  email?: string;
};

type AuthState = {
  status: "authenticating" | "authenticated" | "not-authenticated";
  user?: User;
  token?: string;
  loading: boolean;
  message?: string;
  privilege?: RolesAndPrivilegeRegistry[];
};

const initialState: AuthState = {
  status: "authenticating",
  loading: false,
  privilege: undefined,
};

const authSlice = createSlice({
  name: "authentication",
  initialState,
  reducers: {
    loginHandler(
      state,
      action: PayloadAction<{
        user: User;
        authToken: string;
        privilege: RolesAndPrivilegeRegistry[];
      }>
    ) {
      state.user = action.payload?.user;
      state.token = action.payload?.authToken;
      state.status = "authenticated";
      state.privilege = action.payload?.privilege;
      state.loading = false;
    },

    logoutHandler(state) {
      state.user = undefined;
      state.token = undefined;
      state.privilege = undefined;
      state.status = "not-authenticated";
    },
  },
});
export const authenticationSelector = (state: RootState) =>
  state.authentication;
export const { loginHandler, logoutHandler } = authSlice.actions;

export default authSlice.reducer;
