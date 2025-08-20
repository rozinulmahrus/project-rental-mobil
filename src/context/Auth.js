"use client";

import CircularProgress from "@/components/CircularProgress";
import { Authentication } from "../../firebase/auth";
import { useEffect, useState } from "react";
// import { CircularProgress } from "@mui/material";
import { InitialUserState, useUser } from "./User";

const AuthStateChangeProvider = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);
  const user = useUser();
  const { SetUser } = user;
  const InitiateAuthStateChange = () => {
    Authentication().onAuthStateChanged((user) => {
      if (user) {
        console.log("user is signed in");
        SetUser({ email: user.email, uid: user.uid });
        // localStorage.setItem("user", JSON.stringify(user));
      } else {
        console.log("user is signed out");
        SetUser(InitialUserState);
        // localStorage.removeItem("user");
      }
      setIsLoading(false);
    });
  };

  useEffect(() => {
    InitiateAuthStateChange();
  }, []);

  if (isLoading) {
    return (
      <div className="h-screen flex justify-center items-center">
        <CircularProgress />
      </div>
    );
  }
  return children;
};

export default AuthStateChangeProvider;
