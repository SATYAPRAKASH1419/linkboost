import { Suspense } from "react";
import { SignupForm } from "@/components/auth/SignupForm";
import { AuthLoadingScreen } from "@/components/auth/AuthPageShell";

export default function SignupPage() {
  return (
    <Suspense fallback={<AuthLoadingScreen />}>
      <SignupForm />
    </Suspense>
  );
}
