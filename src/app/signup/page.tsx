'use client';

import Link from "next/link";
import { FcGoogle } from "react-icons/fc";
import { signIn } from "next-auth/react";

export default function SignupPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white/50 p-8">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md border border-gray-200">
        <h1 className="text-3xl font-bold text-blue-900 mb-6 text-center">
          Elevate your maths endeavours further
        </h1>

        <div className="flex flex-col gap-4">
          {/* Google Sign Up */}
          <button
            className="flex items-center justify-center gap-3 rounded-full bg-white border border-gray-300 hover:bg-gray-100 text-gray-800 font-semibold px-8 py-3 text-lg shadow transition-colors"
            onClick={() =>
              signIn("google", {
                callbackUrl: "/", // redirect after login
              })
            }
          >
            <FcGoogle size={24} /> Sign up with Google
          </button>

          {/* Divider */}
          <div className="flex items-center my-4">
            <div className="flex-grow h-px bg-gray-300" />
            <span className="mx-4 text-gray-400">or</span>
            <div className="flex-grow h-px bg-gray-300" />
          </div>

          {/* Email Sign Up */}
          <button
            className="rounded-full bg-blue-900 hover:bg-blue-500 text-white font-semibold px-8 py-3 text-lg shadow transition-colors text-center"
            onClick={() =>
              signIn("email", {
                callbackUrl: "/", // redirect after login
              })
            }
          >
            Sign up with Email
          </button>
        </div>

        <p className="mt-6 text-center text-gray-600 text-sm">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-blue-700 hover:underline font-semibold"
          >
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
