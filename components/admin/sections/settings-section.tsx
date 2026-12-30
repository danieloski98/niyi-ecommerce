"use client";

import { useState } from "react";
import { Check, CheckCircle2, Eye, EyeOff, Lock } from "lucide-react";
import { useAdminStore } from "@/lib/store/use-admin-store";

export function SettingsPasswordSection() {
  const notify = useAdminStore((state) => state.notify);

  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [show, setShow] = useState({ current: false, next: false, confirm: false });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const checks = {
    length: newPw.length >= 8,
    upper: /[A-Z]/.test(newPw),
    number: /\d/.test(newPw),
    special: /[^A-Za-z0-9]/.test(newPw),
  };

  const score = Object.values(checks).filter(Boolean).length;
  const strengthLabel =
    ["Weak", "Fair", "Good", "Strong"][Math.max(0, score - 1)] ?? "Weak";
  const strengthColor =
    ["bg-red-500", "bg-amber-500", "bg-blue-500", "bg-emerald-600"][
      Math.max(0, score - 1)
    ] ?? "bg-red-500";

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSuccess(false);
    if (!currentPw || !newPw || !confirmPw) {
      setError("Please fill out all password fields.");
      return;
    }
    if (newPw !== confirmPw) {
      setError("New password and confirmation do not match.");
      return;
    }
    if (score < 3) {
      setError(
        "Please choose a stronger password that meets at least 3 requirements."
      );
      return;
    }
    setError("");
    setSuccess(true);
    setCurrentPw("");
    setNewPw("");
    setConfirmPw("");
    notify("Your password has been updated");
  };

  return (
    <div className="max-w-xl mx-auto">
      <div className="bg-white border border-[#EAEAEA] rounded-lg p-6 sm:p-8">
        <div className="flex items-center gap-3 pb-5 border-b border-[#EAEAEA]">
          <div className="w-10 h-10 rounded-full bg-[#FAFAFA] border border-[#EAEAEA] flex items-center justify-center">
            <Lock className="w-4 h-4 text-[#141414]" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-[#141414]">
              Update Password
            </h2>
            <p className="text-xs text-[#6B6B6B]">
              Signed in as Daniel Ibinabo · daniel@ateliernoir.com
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-md text-xs text-red-700">
              {error}
            </div>
          )}
          {success && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-md text-xs text-emerald-700 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              Password updated successfully.
            </div>
          )}

          {/* Current Password */}
          <div>
            <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">
              Current Password
            </label>
            <div className="relative">
              <input
                type={show.current ? "text" : "password"}
                value={currentPw}
                onChange={(e) => setCurrentPw(e.target.value)}
                className="w-full pl-3.5 pr-10 py-2.5 text-sm border border-[#EAEAEA] rounded-md focus:border-[#141414] outline-none"
              />
              <button
                type="button"
                onClick={() => setShow((s) => ({ ...s, current: !s.current }))}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B6B6B] hover:text-[#141414] cursor-pointer"
                aria-label="Toggle current password visibility"
              >
                {show.current ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* New Password */}
          <div>
            <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">
              New Password
            </label>
            <div className="relative">
              <input
                type={show.next ? "text" : "password"}
                value={newPw}
                onChange={(e) => setNewPw(e.target.value)}
                className="w-full pl-3.5 pr-10 py-2.5 text-sm border border-[#EAEAEA] rounded-md focus:border-[#141414] outline-none"
              />
              <button
                type="button"
                onClick={() => setShow((s) => ({ ...s, next: !s.next }))}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B6B6B] hover:text-[#141414] cursor-pointer"
                aria-label="Toggle new password visibility"
              >
                {show.next ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Strength Meter */}
            {newPw && (
              <div className="mt-3 space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-[#6B6B6B]">Password strength</span>
                  <span className="font-medium text-[#141414]">
                    {strengthLabel}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {[0, 1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className={`h-1.5 rounded-full transition-colors ${
                        i < score ? strengthColor : "bg-neutral-200"
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Requirements */}
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px]">
              {[
                { ok: checks.length, label: "At least 8 characters" },
                { ok: checks.upper, label: "One uppercase letter" },
                { ok: checks.number, label: "One number" },
                { ok: checks.special, label: "One special character" },
              ].map((req) => (
                <div
                  key={req.label}
                  className={`flex items-center gap-1.5 ${
                    req.ok ? "text-emerald-700" : "text-[#6B6B6B]"
                  }`}
                >
                  <Check
                    className={`w-3 h-3 ${req.ok ? "opacity-100" : "opacity-30"}`}
                  />
                  <span>{req.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">
              Confirm New Password
            </label>
            <div className="relative">
              <input
                type={show.confirm ? "text" : "password"}
                value={confirmPw}
                onChange={(e) => setConfirmPw(e.target.value)}
                className="w-full pl-3.5 pr-10 py-2.5 text-sm border border-[#EAEAEA] rounded-md focus:border-[#141414] outline-none"
              />
              <button
                type="button"
                onClick={() => setShow((s) => ({ ...s, confirm: !s.confirm }))}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B6B6B] hover:text-[#141414] cursor-pointer"
                aria-label="Toggle confirm password visibility"
              >
                {show.confirm ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-[#141414] text-white text-xs font-medium uppercase tracking-wider rounded-md hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
}
