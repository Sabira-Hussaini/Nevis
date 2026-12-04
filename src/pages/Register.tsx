import { useTranslation } from "react-i18next";

import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Eye, EyeOff, MailCheck } from "lucide-react";
import AuthLayout from "../features/auth/AuthLayout";
import { supabase } from "../lib/supabase";

export default function Register() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!fullName.trim()) {
      setError("auth.nameRequired");
      return;
    }

    if (password.length < 8) {
      setError("auth.passwordLength");
      return;
    }

    if (password !== confirmPassword) {
      setError("auth.passwordMismatch");
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: fullName.trim(),
          },
          emailRedirectTo: `${window.location.origin}/login`,
        },
      });

      if (error) throw error;

      if (data.session) {
        navigate("/dashboard", { replace: true });
      } else {
        setSuccess(true);
      }
    } catch {
      setError("auth.registerError");
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-md border border-border bg-surface px-4 py-3 outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary";

  if (success) {
    return (
      <AuthLayout
        title={t("auth.checkInbox")}
        description={t("auth.inboxDescription")}
      >
        <div className="rounded-xl border border-border bg-surface p-6">
          <MailCheck
            size={40}
            strokeWidth={1.5}
            className="mb-5 text-primary"
            aria-hidden="true"
          />

          <p role="status" className="leading-relaxed text-muted">
            {t("auth.confirmationBefore")}{" "}
            <strong className="text-primary">
              <bdi>{email}</bdi>
            </strong>.{" "}
            {t("auth.confirmationAfter")}
          </p>

          <Link
            to="/login"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            {t("auth.backToLogin")}
            <ArrowRight size={16} aria-hidden="true" className="rtl:rotate-180" />
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title={t("auth.registerTitle")}
      description={t("auth.registerDescription")}
    >
      <form onSubmit={handleSubmit} className="space-y-5">

        <div>
          <label
            htmlFor="fullName"
            className="mb-2 block text-sm font-medium"
          >
            {t("auth.fullName")}
          </label>

          <input
            id="fullName"
            type="text"
            autoComplete="name"
            dir="auto"
            placeholder={t("auth.yourName")}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
            maxLength={100}
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-medium"
          >
            {t("auth.email")}
          </label>

          <input
            id="email"
            type="email"
            dir="ltr"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="mb-2 block text-sm font-medium"
          >
            {t("auth.password")}
          </label>

          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder={t("auth.createPassword")}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              className={`${inputClass} pe-12`}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={
                showPassword ? t("auth.hidePassword") : t("auth.showPassword")
              }
              className="absolute end-4 top-1/2 -translate-y-1/2 text-muted"
            >
              {showPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>
          </div>

          <p className="mt-2 text-xs text-muted">
            {t("auth.passwordHint")}
          </p>
        </div>

        <div>
          <label
            htmlFor="confirmPassword"
            className="mb-2 block text-sm font-medium"
          >
            {t("auth.confirmPassword")}
          </label>

          <input
            id="confirmPassword"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder={t("auth.repeatPassword")}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            minLength={8}
            className={inputClass}
          />
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700"
          >
            {t(error)}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-3 rounded-md bg-primary px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? t("auth.creatingAccount") : t("auth.register")}

          {!loading && (
            <ArrowRight size={18} aria-hidden="true" className="rtl:rotate-180" />
          )}
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-muted">
        {t("auth.existingAccount")}{" "}
        <Link
          to="/login"
          className="font-medium text-primary hover:underline"
        >
          {t("auth.login")}
        </Link>
      </p>
    </AuthLayout>
  );
}
