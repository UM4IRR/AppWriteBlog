import React from "react";
import { Login as LoginComponent } from "../components";

function Login() {
  return (
    <div className="py-16 flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md">
        <LoginComponent />
      </div>
    </div>
  );
}

export default Login;
