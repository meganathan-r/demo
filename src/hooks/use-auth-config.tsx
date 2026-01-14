import { useState } from "react";
import { useDispatch } from "react-redux";
import { loginHandler } from "../store/authentication/authentication";

export function useAuthConfig() {
  const dispatch = useDispatch();
  const [authConfig] = useState(() => {
    const raw = sessionStorage.getItem("auth-user");
    return raw ? JSON.parse(raw) : null;
  });

  if (authConfig) {
    dispatch(loginHandler(authConfig));
  }

  return { authConfig };
}
