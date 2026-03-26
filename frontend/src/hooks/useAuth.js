import { useState, useEffect } from "react";
import { getUser, getToken } from "../utils/helpers";

export const useAuth = () => {
  const [user, setUser] = useState(getUser());
  const [token, setToken] = useState(getToken());

  const refresh = () => {
    setUser(getUser());
    setToken(getToken());
  };

  return { user, token, isAuthenticated: !!token, refresh };
};
