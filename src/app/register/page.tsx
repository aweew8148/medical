import { RegisterForm } from "@/components/register-form";
import { Logo } from "@/components/icons";
import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] p-4">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center text-center mb-8">
            <Logo className="w-12 h-12 text-primary mb-4" />
            <h1 className="text-3xl font-bold">Create an Account</h1>
            <p className="text-muted-foreground">Join MediCall to manage your health.</p>
        </div>
        <RegisterForm />
         <p className="text-center text-sm text-muted-foreground mt-6">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-primary hover:underline">
            Log In
          </Link>
        </p>
      </div>
    </div>
  );
}
