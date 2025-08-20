"use client";

import Login from "./login/page";
import withUprotected from "@/hoc/withUnprotected";
import AuthStateChangeProvider from "@/context/Auth";
const Home = () => {
  return (
    <>
      {/* <AuthStateChangeProvider /> */}
      <Login />;
    </>
  );
};

export default withUprotected(Home);
