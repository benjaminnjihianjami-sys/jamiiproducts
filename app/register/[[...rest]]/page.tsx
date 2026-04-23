import { SignUp } from "@clerk/nextjs";

export default function RegisterPage() {
  return (
    <div className="min-h-screen grid place-items-center p-4">
      <SignUp signInUrl="/login" />
    </div>
  );
}
