import React from "react";
import { auth } from "../components/firebase";
import { useNavigate, Link } from "react-router-dom";

export default function ProfilePage({ user }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await auth.signOut();
      navigate("/login");
    } catch (e) {
      console.error("Logout failed", e);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow p-8 text-center">
          <h2 className="text-xl font-semibold text-gray-900">You are not logged in</h2>
          <p className="mt-2 text-gray-600">Please login to view your profile.</p>
          <div className="mt-6">
            <Link
              to="/login"
              className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 transition-colors"
            >
              Go to Login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const { email, displayName, photoURL } = user;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white px-4">
      <div className="max-w-3xl mx-auto py-12">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="bg-blue-600 h-28"></div>
          <div className="px-8 pb-8 -mt-12">
            <div className="flex items-end gap-6">
              <div className="h-24 w-24 rounded-2xl bg-white shadow -mt-8 flex items-center justify-center overflow-hidden ring-2 ring-white">
                {photoURL ? (
                  <img src={photoURL} alt="avatar" className="h-full w-full object-cover" />
                ) : (
                  <div className="h-full w-full flex items-center justify-center bg-blue-50 text-blue-700 font-bold text-3xl">
                    {(displayName || email || "U").charAt(0).toUpperCase()}
                  </div>
                )}
              </div>
              <div className="flex-1">
                <h1 className="text-2xl font-bold text-gray-900">{displayName || "Your Profile"}</h1>
                <p className="text-gray-600">{email}</p>
              </div>
              <button
                onClick={handleLogout}
                className="rounded-lg bg-gray-900 text-white px-4 py-2 hover:bg-black transition-colors"
              >
                Logout
              </button>
            </div>

            <div className="mt-8 grid md:grid-cols-2 gap-6">
              <div className="rounded-xl border border-gray-200 p-5">
                <h3 className="text-sm font-semibold text-gray-900">Account</h3>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-gray-600">Email</dt>
                    <dd className="text-gray-900">{email}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-600">Name</dt>
                    <dd className="text-gray-900">{displayName || "—"}</dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-xl border border-gray-200 p-5">
                <h3 className="text-sm font-semibold text-gray-900">Resume Builder</h3>
                <p className="mt-3 text-sm text-gray-600">
                  Continue building your resume with our guided steps and live preview.
                </p>
                <div className="mt-4">
                  <Link
                    to="/builder"
                    className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 transition-colors"
                  >
                    Go to Builder
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-gray-200 p-5">
              <h3 className="text-sm font-semibold text-gray-900">Security</h3>
              <p className="mt-3 text-sm text-gray-600">
                Your session is securely managed by Firebase Authentication.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
