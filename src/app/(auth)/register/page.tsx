import { AuthForm } from "@/components/forms/auth-form";

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 gradient-subtle pointer-events-none" />
      <div className="relative w-full max-w-md mx-auto px-4">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="h-10 w-10 rounded-xl gradient-primary flex items-center justify-center">
              <span className="text-white font-bold text-lg">A</span>
            </div>
          </div>
          <h1 className="text-3xl font-bold mb-2">Create your account</h1>
          <p className="text-muted-foreground">
            Start automating your freelance agency
          </p>
        </div>
        <div className="glass-card p-8">
          <AuthForm mode="register" />
        </div>
      </div>
    </div>
  );
}