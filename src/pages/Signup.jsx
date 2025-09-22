import React from "react";
import { Signup as SignupComponent } from "../components";

export default function Signup() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12">
      <div className="w-full max-w-md">
        <SignupComponent />
      </div>
    </div>
  );
}
