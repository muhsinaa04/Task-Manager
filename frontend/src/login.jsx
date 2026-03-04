import React from "react";
import { Formik } from "formik";
import { useNavigate, Link } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";
import api from "./api/axios";


const Login = () => {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen w-full bg-gradient-to-br from-teal-900 via-orange-200 to-orange-400 bg-fixed flex items-start justify-center py-24"
    >

      <div className="p-8 w-[350px] bg-gradient-to-br from-teal-900 via-orange-200 rounded-2xl border border-white/90  shadow-2xl p-6 md:p-10 space-y-8">
        <h1 className="text-3xl font-bold mb-2 text-center">Login</h1>
        <p className="text-center text-gray-800 mb-6">
          Welcome back! Please login
        </p>

        <Formik
          initialValues={{ email: "", password: "" }}
          validate={(values) => {
            const errors = {};
            if (!values.email) {
              errors.email = "Required";
            } else if (
              !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)
            ) {
              errors.email = "Invalid email address";
            }

            if (!values.password) {
              errors.password = "Required";
            }

            return errors;
          }}
          onSubmit={async (values) => {
            try {
              const res = await api.post("/user/login", values);

              localStorage.setItem("token", res.data.accesstoken);
              navigate("/home");

            } catch (error) {
              alert(error.response?.data?.message || "login failed");
            }
          }}
        >
          {({
            values,
            errors,
            touched,
            handleChange,
            handleBlur,
            handleSubmit,
            isSubmitting,
          }) => (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="email"
                name="email"
                placeholder="Enter e-mail"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.email}
                className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-md placeholder-gray-800 focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              {errors.email && touched.email && (
                <div className="text-red-500 text-sm mb-2">{errors.email}</div>
              )}

              <input
                type="password"
                name="password"
                placeholder="Enter password"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.password}
                className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-md placeholder-gray-800 focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              {errors.password && touched.password && (
                <div className="text-red-500 text-sm mb-2">
                  {errors.password}
                </div>
              )}

              <div className="flex justify-between">
                <a href="/forgot-password" className="hover:underline text-green-700">
                  Forgot Password?
                </a>
                <Link to="/" className="hover:underline text-green-700">
                  Sign-Up
                </Link>
              </div>

              <button
                type="button"
                onClick={() =>
                  window.location.href = "http://localhost:3000/api/user/google"
                }
                className="w-full py-2 bg-teal-900 text-white font-semibold rounded-md hover:opacity-90 transition"
              >
                Continue With Google
              </button>

              <button
                type="submit"
                // disabled={isSubmitting}
                className="w-full py-2 bg-teal-900 text-white font-semibold rounded-md hover:opacity-90 transition"
              >
                Login
              </button>
            </form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default Login;
