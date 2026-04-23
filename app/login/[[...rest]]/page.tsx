import { SignIn } from "@clerk/nextjs";

export default function LoginPage() {
  return (
    <div className="min-h-screen grid place-items-center p-4">
      <SignIn signUpUrl="/register" />
    </div>
  );
}
