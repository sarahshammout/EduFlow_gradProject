import { useLocation } from "wouter";
import { BookOpen, CheckCircle, Mail } from "lucide-react";

export default function EmailSent() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-8">
      <div className="w-full max-w-md text-center">
        <div className="flex justify-center mb-8">
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
        </div>

        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <Mail className="w-10 h-10 text-green-500" />
        </div>

        <div className="flex items-center justify-center gap-2 mb-4">
          <CheckCircle className="w-5 h-5 text-green-500" />
          <span className="text-green-600 font-medium">Email sent successfully</span>
        </div>

        <h1 className="text-3xl font-bold text-secondary mb-3">Check your inbox</h1>
        <p className="text-muted-foreground mb-2">
          We've sent a password reset link to your email address.
        </p>
        <p className="text-muted-foreground text-sm mb-10">
          The link will expire in 30 minutes. Check your spam folder if you don't see it.
        </p>

        <button
          data-testid="button-back-login"
          onClick={() => setLocation("/login")}
          className="px-6 py-2.5 bg-primary text-white font-semibold rounded-lg hover:bg-accent transition-colors"
        >
          Back to Sign In
        </button>
      </div>
    </div>
  );
}
