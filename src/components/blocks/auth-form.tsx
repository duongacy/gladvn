import * as React from "react";

import { CheckboxPreset } from "../macro/checkbox-preset";
import { InputPreset } from "../macro/input-preset";
import { PasswordInputPreset } from "../macro/password-input-preset";
import { Button } from "../micro/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../micro/card";

export default function AuthCardBlock() {
  const [isLoading, setIsLoading] = React.useState(false);
  const [mode, setMode] = React.useState<"login" | "register">("login");

  const handleSubmit = React.useCallback((e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1000);
  }, []);

  const handleToggleMode = React.useCallback(() => {
    setMode((prev) => (prev === "login" ? "register" : "login"));
  }, []);

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-neutral-50 p-4 dark:bg-neutral-950">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-left">
          <CardTitle className="text-2xl font-bold">
            {mode === "login" ? "Welcome back" : "Create an account"}
          </CardTitle>
          <CardDescription>
            {mode === "login"
              ? "Enter your email below to login to your account"
              : "Enter your details below to create your account"}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <form
            noValidate
            onSubmit={handleSubmit}
            className="flex flex-col gap-4"
          >
            {mode === "register" && (
              <InputPreset
                id="name"
                name="name"
                label="Full Name"
                placeholder="John Doe"
                required
              />
            )}

            <InputPreset
              id="email"
              name="email"
              type="email"
              label="Email"
              placeholder="m@example.com"
              required
            />

            <PasswordInputPreset
              id="password"
              name="password"
              label={
                <div className="flex w-full items-center justify-between gap-2">
                  <span>Password</span>
                  {mode === "login" && (
                    <Button
                      type="button"
                      variant="link"
                      color="primary"
                      className="h-auto p-0 text-xs font-medium"
                      tabIndex={-1}
                    >
                      Forgot password?
                    </Button>
                  )}
                </div>
              }
              required
            />

            {mode === "register" && (
              <CheckboxPreset
                id="terms"
                name="terms"
                required
                label={
                  <span className="text-sm font-normal text-neutral-500 dark:text-neutral-400">
                    I agree to the{" "}
                    <a
                      href="#"
                      className="text-primary-600 hover:underline dark:text-primary-400"
                    >
                      terms and conditions
                    </a>
                  </span>
                }
              />
            )}

            <Button
              type="submit"
              className="w-full"
              disabled={isLoading}
              aria-busy={isLoading}
            >
              {isLoading
                ? "Processing..."
                : mode === "login"
                  ? "Login"
                  : "Create account"}
            </Button>
          </form>

          <div className="flex justify-center">
            <span className="text-xs font-medium text-neutral-500 uppercase dark:text-neutral-400">
              Or continue with
            </span>
          </div>

          <div className="flex flex-col gap-4">
            <Button
              type="button"
              variant="outline"
              color="secondary"
              className="w-full"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Google
            </Button>

            <div className="text-center text-sm">
              <span className="text-neutral-500 dark:text-neutral-400">
                {mode === "login"
                  ? "Don't have an account? "
                  : "Already have an account? "}
              </span>
              <Button
                type="button"
                variant="link"
                color="primary"
                className="h-auto p-0 font-semibold"
                onClick={handleToggleMode}
              >
                {mode === "login" ? "Sign up" : "Sign in"}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
