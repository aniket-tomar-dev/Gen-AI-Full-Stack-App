import { useContext, useEffect } from "react";
import { AuthContext } from "../auth.context.jsx";
import { login, register, logout, getMe } from "../services/auth.api.js";

export const useAuth = () => {
  const context = useContext(AuthContext);
  const { user, setUser, loading, setLoading } = context;

  const handleLogin = async (email, password) => {
    setLoading(true);

    try {
      const data = await login({ email, password });
      setUser(data.user);
      return true;
    } catch (error) {
      return error.response?.data?.message || "Unable to sign in. Please try again.";
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (username, email, password) => {
    setLoading(true);

    try {
      const data = await register({ username, email, password });
      setUser(data.user);
      return true;
    } catch (error) {
      return error.response?.data?.message || "Unable to create your account.";
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setLoading(true);
    try {
      await logout();
      setUser(null);
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const getAndSetUser = async () => {
      try {
        const data = await getMe();
        setUser(data.user);
      } catch (error) {
        setUser(null);
        if (error.response?.status !== 401) {
          console.error("Could not verify the current session:", error);
        }
      } finally {
        setLoading(false);
      }
    };
    getAndSetUser();
  }, [setLoading, setUser]);

  return { user, loading, handleLogin, handleRegister, handleLogout };
};
