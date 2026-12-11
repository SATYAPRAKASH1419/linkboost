import { Suspense } from "react";
import { SignupForm } from "@/features/auth/components/SignupForm";
import { AuthLoadingScreen } from "@/features/auth/components/AuthPageShell";

export default function SignupPage() {
  return (
    <Suspense fallback={<AuthLoadingScreen />}>
      <SignupForm />
    </Suspense>
  );
}
