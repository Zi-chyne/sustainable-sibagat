import { FormEvent, useEffect, useState } from "react";
import { Link, Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, Eye, EyeOff, Facebook, Leaf, LockKeyhole, Mail, Sprout, UserRound } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { authAPI } from "@/services/api";
import { validatePasswordStrength } from "@/utils/security";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import "./AuthPage.css";

interface AuthPageProps {
  mode: "login" | "register";
}

const AuthPage = ({ mode }: AuthPageProps) => {
  const isRegister = mode === "register";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login, loginWithOAuthCode, register, isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const oauthCode = searchParams.get("oauth_code");
  const oauthError = searchParams.get("oauth_error");

  useEffect(() => {
    if (oauthError) {
      const messages: Record<string, string> = {
        not_configured: "Social sign-in needs provider credentials in the backend environment.",
        account_conflict: "An account already uses this email. Sign in with that account first.",
        cancelled: "Sign-in was cancelled.",
        invalid_state: "Sign-in could not be verified. Please try again.",
        failed: "Social sign-in failed. Please try again.",
      };
      toast.error(messages[oauthError] ?? "Social sign-in failed. Please try again.");
      setSearchParams((params) => {
        params.delete("oauth_error");
        return params;
      }, { replace: true });
      return;
    }

    if (!oauthCode) return;
    let isActive = true;
    setIsSubmitting(true);
    void loginWithOAuthCode(oauthCode)
      .then(() => {
        if (!isActive) return;
        toast.success("Welcome back.");
        navigate("/", { replace: true });
      })
      .catch((error: unknown) => {
        if (!isActive) return;
        toast.error(error instanceof Error ? error.message : "We could not complete your sign-in.");
        setSearchParams((params) => {
          params.delete("oauth_code");
          return params;
        }, { replace: true });
      })
      .finally(() => {
        if (isActive) setIsSubmitting(false);
      });

    return () => {
      isActive = false;
    };
  }, [loginWithOAuthCode, navigate, oauthCode, oauthError, setSearchParams]);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isRegister) {
      if (password !== confirmPassword) {
        toast.error("Your passwords do not match.");
        return;
      }
      const validation = validatePasswordStrength(password);
      if (!validation.isValid) {
        toast.error(validation.errors[0]);
        return;
      }
    }

    setIsSubmitting(true);
    try {
      if (isRegister) {
        await register(name.trim(), email.trim(), password);
        toast.success("Your account is ready. Welcome to the harvest.");
      } else {
        await login(email.trim(), password);
        toast.success("Welcome back.");
      }
      navigate("/", { replace: true });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "We could not complete your request.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-visual" aria-label="Fresh harvest from our community">
        <Link to="/" className="auth-brand" aria-label="Sibagat Green Harvest home">
          <span className="auth-brand-mark"><Leaf size={22} /></span>
          <span>Sibagat <strong>Green Harvest</strong></span>
        </Link>
        <div className="auth-visual-copy">
          <span className="auth-kicker"><Sprout size={15} /> GROWN WITH CARE, SHARED WITH YOU</span>
          <h1>Rooted in the land.<br />Grown for the table.</h1>
          <p>Good things grow when a community comes together.</p>
        </div>
        <div className="auth-image-credit">A little closer to where your food begins.</div>
      </section>

      <section className="auth-panel">
        <Link className="auth-back-link" to="/">
          <ArrowLeft size={16} /> Back to the market
        </Link>
        <div className="auth-form-wrap">
          <div className="auth-heading">
            <span className="auth-eyebrow">SIBAGAT GREEN HARVEST</span>
            <h2>{isRegister ? "Join the community" : "Welcome back"}</h2>
            <p>{isRegister ? "Create an account to bring the harvest home." : "Sign in to continue to your market."}</p>
          </div>

          {!isRegister && (
            <>
              <div className="auth-social-options" aria-label="Social sign-in options">
                <button className="auth-social-button" type="button" disabled={isSubmitting || isLoading} onClick={() => authAPI.startOAuth("facebook")}>
                  <Facebook size={18} aria-hidden="true" />
                  <span>Continue with Facebook</span>
                </button>
                <button className="auth-social-button" type="button" disabled={isSubmitting || isLoading} onClick={() => authAPI.startOAuth("google")}>
                  <svg className="auth-google-mark" viewBox="0 0 48 48" aria-hidden="true">
                    <path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.9 6.1-15Z" />
                    <path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.6-5.1c-1.8 1.2-4 1.9-6.9 1.9-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44Z" />
                    <path fill="#FBBC05" d="M12.6 27.5a12 12 0 0 1 0-7v-5.3H5.8a20 20 0 0 0 0 17.6l6.8-5.3Z" />
                    <path fill="#EA4335" d="M24 12.1c3 0 5.7 1 7.8 3.1l5.8-5.8A19.4 19.4 0 0 0 24 4 20 20 0 0 0 5.8 15.2l6.8 5.3c1.6-4.8 6.1-8.4 11.4-8.4Z" />
                  </svg>
                  <span>Continue with Google</span>
                </button>
              </div>
              <div className="auth-divider" aria-hidden="true"><span>or continue with email</span></div>
            </>
          )}

          <form className="auth-form" onSubmit={handleSubmit}>
            {isRegister && (
              <div className="auth-field">
                <Label htmlFor="auth-name">Full name</Label>
                <div className="auth-input-wrap">
                  <UserRound size={17} aria-hidden="true" />
                  <Input id="auth-name" autoComplete="name" placeholder="Your name" value={name} onChange={(event) => setName(event.target.value)} required />
                </div>
              </div>
            )}
            <div className="auth-field">
              <Label htmlFor="auth-email">Email address</Label>
              <div className="auth-input-wrap">
                <Mail size={17} aria-hidden="true" />
                <Input id="auth-email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} required />
              </div>
            </div>
            <div className="auth-field">
              <Label htmlFor="auth-password">Password</Label>
              <div className="auth-input-wrap">
                <LockKeyhole size={17} aria-hidden="true" />
                <Input id="auth-password" type={showPassword ? "text" : "password"} autoComplete={isRegister ? "new-password" : "current-password"} placeholder={isRegister ? "Create a password" : "Enter your password"} value={password} onChange={(event) => setPassword(event.target.value)} required />
                <button className="auth-password-toggle" type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? "Hide password" : "Show password"}>
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>
            {isRegister && (
              <div className="auth-field">
                <Label htmlFor="auth-confirm-password">Confirm password</Label>
                <div className="auth-input-wrap">
                  <LockKeyhole size={17} aria-hidden="true" />
                  <Input id="auth-confirm-password" type={showPassword ? "text" : "password"} autoComplete="new-password" placeholder="Enter your password again" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} required />
                </div>
              </div>
            )}
            <Button className="auth-submit" type="submit" disabled={isSubmitting || isLoading}>
              {isSubmitting || isLoading ? "Please wait..." : isRegister ? "Create your account" : "Sign in"}
            </Button>
          </form>

          <p className="auth-switch">
            {isRegister ? "Already part of the community?" : "New to the market?"}{" "}
            <Link to={isRegister ? "/login" : "/register"}>{isRegister ? "Sign in" : "Create an account"}</Link>
          </p>
          <p className="auth-terms">By continuing, you agree to shop thoughtfully and support local growers.</p>
        </div>
        <span className="auth-panel-foot">Fresh from our community to yours.</span>
      </section>
    </main>
  );
};

export default AuthPage;