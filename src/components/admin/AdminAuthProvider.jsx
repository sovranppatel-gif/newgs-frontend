"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  adminLogout,
  fetchAdminSession,
  registerUnauthorizedHandler,
} from "@/lib/adminApi";

const AdminAuthContext = createContext(null);

export function AdminAuthProvider({ children }) {
  const [state, setState] = useState({
    status: "loading", // "loading" | "authenticated" | "unauthenticated" | "unavailable"
    admin: null,
    csrfToken: "",
    errorMessage: "",
  });

  const refreshSession = useCallback(async () => {
    const res = await fetchAdminSession();
    if (res.ok && res.admin) {
      setState({
        status: "authenticated",
        admin: res.admin,
        csrfToken: res.csrfToken || "",
        errorMessage: "",
      });
      return res;
    }

    if (res.status === 401) {
      setState({
        status: "unauthenticated",
        admin: null,
        csrfToken: "",
        errorMessage: "",
      });
      return res;
    }

    setState({
      status: "unavailable",
      admin: null,
      csrfToken: "",
      errorMessage:
        res.message || "CRM backend or MongoDB service is currently unavailable.",
    });
    return res;
  }, []);

  useEffect(() => {
    registerUnauthorizedHandler(() => {
      setState({
        status: "unauthenticated",
        admin: null,
        csrfToken: "",
        errorMessage: "Your session expired. Please sign in again.",
      });
    });

    let active = true;
    fetchAdminSession().then((res) => {
      if (!active) return;
      if (res.ok && res.admin) {
        setState({
          status: "authenticated",
          admin: res.admin,
          csrfToken: res.csrfToken || "",
          errorMessage: "",
        });
      } else if (res.status === 401) {
        setState({
          status: "unauthenticated",
          admin: null,
          csrfToken: "",
          errorMessage: "",
        });
      } else {
        setState({
          status: "unavailable",
          admin: null,
          csrfToken: "",
          errorMessage:
            res.message ||
            "CRM backend or MongoDB service is currently unavailable.",
        });
      }
    });

    return () => {
      active = false;
      registerUnauthorizedHandler(null);
    };
  }, []);

  const applyAuthenticatedSession = useCallback((payload) => {
    setState({
      status: "authenticated",
      admin: payload.admin,
      csrfToken: payload.csrfToken || "",
      errorMessage: "",
    });
  }, []);

  const signOut = useCallback(async () => {
    await adminLogout(state.csrfToken);
    setState({
      status: "unauthenticated",
      admin: null,
      csrfToken: "",
      errorMessage: "",
    });
  }, [state.csrfToken]);

  const value = useMemo(
    () => ({
      ...state,
      refreshSession,
      applyAuthenticatedSession,
      signOut,
    }),
    [state, refreshSession, applyAuthenticatedSession, signOut]
  );

  return (
    <AdminAuthContext.Provider value={value}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error("useAdminAuth must be used inside AdminAuthProvider.");
  }
  return ctx;
}
