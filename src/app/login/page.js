"use client";
import { useState } from "react";
import { SignIn } from "../../../firebase/auth";
import CircularProgress from "@/components/CircularProgress";
import Alert from "@mui/material/Alert";
import Snackbar from "@mui/material/Snackbar";
import IconEyeOpen from "@/components/icon/iconEyeOpen";
import IconEyeClose from "@/components/icon/iconEyeClose";
import withUprotected from "@/hoc/withUnprotected";
const Login = () => {
  const [isLoading, setIsloading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
  });
  const handleSubmit = async (e) => {
    setIsloading(true);
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    try {
      await SignIn(email, password);
    } catch (error) {
      setIsloading(false);
      setSnackbar({
        open: true,
        message: error.code,
      });
    }
  };

  const snackbarClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setSnackbar({
      open: false,
    });
  };

  return (
    <>
      <Snackbar
        open={snackbar.open}
        autoHideDuration={5000}
        onClose={snackbarClose}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={snackbarClose}
          severity="error"
          sx={{ width: "100%" }}
          variant="filled"
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
      <div className="h-screen flex">
        <div className="hidden lg:flex w-full lg:w-1/2 bg-[linear-gradient(rgba(2,2,2,.5),rgba(0,0,0,.5)),url('/assets/img/cars.jpg')] bg-cover justify-around items-center">
          <div
            className=" 
                    bg-black 
                    opacity-20 
                    inset-0 
                    z-0"
          ></div>
          <div className="w-full mx-auto px-20 flex-col items-center space-y-6">
            <h1 className="text-white font-bold text-4xl font-sans">
              King's Rent-Car
            </h1>
            <p className="text-white mt-1"></p>
          </div>
        </div>
        <div className="flex w-full lg:w-1/2 justify-center items-center bg-[rgba(2,2,2,.1)] space-y-8">
          <div className="w-full px-8 md:px-32 lg:px-24">
            <form
              className="bg-white rounded-md shadow-2xl p-5"
              onSubmit={(e) => handleSubmit(e)}
            >
              <h1 className="text-gray-800 font-bold text-2xl mb-1">Login</h1>
              <p className="text-sm font-normal text-gray-600 mb-8">
                Welcome Back
              </p>
              <div className="relative mb-6">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
                  <svg
                    className="w-4 h-4 text-gray-500 dark:text-gray-400"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 20 16"
                  >
                    <path d="m10.036 8.278 9.258-7.79A1.979 1.979 0 0 0 18 0H2A1.987 1.987 0 0 0 .641.541l9.395 7.737Z" />
                    <path d="M11.241 9.817c-.36.275-.801.425-1.255.427-.428 0-.845-.138-1.187-.395L0 2.6V14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V2.5l-8.759 7.317Z" />
                  </svg>
                </div>
                <input
                  type="text"
                  name="email"
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 p-2.5  dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  placeholder="Email Address"
                />
              </div>
              <div className="relative mb-6">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
                  <svg
                    className="w-4 h-4 text-gray-500 dark:text-gray-400"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 16 20"
                  >
                    <path d="M14 7h-1.5V4.5a4.5 4.5 0 1 0-9 0V7H2a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2Zm-5 8a1 1 0 1 1-2 0v-3a1 1 0 1 1 2 0v3Zm1.5-8h-5V4.5a2.5 2.5 0 1 1 5 0V7Z" />
                  </svg>
                </div>
                <input
                  type={isOpen ? "text" : "password"}
                  name="password"
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 p-2.5  dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  placeholder="Password"
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm leading-5 cursor-pointer">
                  <p
                    className="font-semibold"
                    onClick={() => setIsOpen(!isOpen)}
                  >
                    {isOpen ? (
                      <IconEyeClose className={"!animate-none w-5 h-5"} />
                    ) : (
                      <IconEyeOpen className={"!animate-none w-5 h-5"} />
                    )}
                  </p>
                </div>
              </div>
              <button
                type="submit"
                className={`block w-full ${
                  isLoading
                    ? "bg-gray-300"
                    : "bg-indigo-600 hover:bg-indigo-700 hover:-translate-y-1 transition-all duration-500"
                } mt-5 py-2 rounded-2xl text-white font-semibold mb-2`}
                disabled={isLoading}
              >
                {isLoading ? <CircularProgress size="w-7 h-7" /> : "Sign In"}
              </button>
              <div className="flex justify-between mt-4">
                {/* <Link href="/register" className="text-sm ml-2 hover:text-blue-500 cursor-pointer hover:-translate-y-1 duration-500 transition-all">{"Don't have an account yet?"}</Link> */}
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default withUprotected(Login);
