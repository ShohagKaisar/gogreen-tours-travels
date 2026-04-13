'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LogIn, UserPlus, Mail, Lock, User, Phone, Eye, EyeOff, Shield,
  ArrowRight, CheckCircle2, Leaf, Globe,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useAppStore } from '@/store/useAppStore';
import { useToast } from '@/hooks/use-toast';

type AuthTab = 'login' | 'register';

export default function AuthPage() {
  const navigate = useAppStore((s) => s.navigate);
  const setCurrentUser = useAppStore((s) => s.setCurrentUser);
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<AuthTab>('login');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Login form
  const [loginForm, setLoginForm] = useState({ email: '', password: '', remember: false });
  // Register form
  const [registerForm, setRegisterForm] = useState({
    name: '', email: '', phone: '', password: '', confirmPassword: '', terms: false,
  });
  // Forgot password dialog
  const [showForgot, setShowForgot] = useState(false);

  const updateLogin = (field: string, value: string | boolean) => {
    setLoginForm((prev) => ({ ...prev, [field]: value }));
  };

  const updateRegister = (field: string, value: string | boolean) => {
    setRegisterForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginForm.email || !loginForm.password) {
      toast({ title: 'Error', description: 'Please fill in all fields.', variant: 'destructive' });
      return;
    }
    try {
      setLoading(true);
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginForm.email, password: loginForm.password }),
      });
      const data = await res.json();
      if (data.user) {
        setCurrentUser(data.user);
        toast({ title: 'Welcome back!', description: `Logged in as ${data.user.name || data.user.email}` });
        if (data.user.role === 'admin') {
          navigate('admin');
        } else {
          navigate('dashboard');
        }
      } else {
        toast({ title: 'Login Failed', description: data.error || 'Invalid credentials.', variant: 'destructive' });
      }
    } catch {
      toast({ title: 'Error', description: 'Something went wrong. Please try again.', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!registerForm.name || !registerForm.email || !registerForm.password) {
      toast({ title: 'Error', description: 'Please fill in all required fields.', variant: 'destructive' });
      return;
    }
    if (registerForm.password !== registerForm.confirmPassword) {
      toast({ title: 'Error', description: 'Passwords do not match.', variant: 'destructive' });
      return;
    }
    if (registerForm.password.length < 6) {
      toast({ title: 'Error', description: 'Password must be at least 6 characters.', variant: 'destructive' });
      return;
    }
    if (!registerForm.terms) {
      toast({ title: 'Error', description: 'Please accept the terms and conditions.', variant: 'destructive' });
      return;
    }
    try {
      setLoading(true);
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: registerForm.name,
          email: registerForm.email,
          phone: registerForm.phone,
          password: registerForm.password,
        }),
      });
      const data = await res.json();
      if (data.user) {
        toast({ title: 'Registration Successful!', description: 'Please log in with your credentials.' });
        setActiveTab('login');
        setLoginForm((prev) => ({ ...prev, email: registerForm.email }));
        setRegisterForm({ name: '', email: '', phone: '', password: '', confirmPassword: '', terms: false });
      } else {
        toast({ title: 'Registration Failed', description: data.error || 'Something went wrong.', variant: 'destructive' });
      }
    } catch {
      toast({ title: 'Error', description: 'Something went wrong. Please try again.', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = () => {
    toast({ title: 'Password Reset', description: 'Password reset feature coming soon! Please contact support for assistance.' });
    setShowForgot(false);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Auth Header */}
      <section className="relative bg-gradient-to-br from-emerald-700 via-emerald-600 to-sky-600 text-white py-12 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'url("/images/gallery-banner.jpg")', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        </div>
        <div className="absolute top-6 right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center justify-center gap-2 mb-2">
              <Leaf className="w-6 h-6" />
              <span className="text-lg font-semibold">Go Green Tours</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold">
              {activeTab === 'login' ? 'Welcome Back' : 'Create Account'}
            </h1>
            <p className="text-white/70 mt-1">
              {activeTab === 'login' ? 'Sign in to manage your bookings and explore tours' : 'Join our community of passionate travelers'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="w-full max-w-md"
        >
          <Card className="border shadow-lg overflow-hidden">
            {/* Tabs */}
            <div className="flex border-b bg-muted/30">
              <button
                className={`flex-1 py-4 text-sm font-medium flex items-center justify-center gap-2 transition-colors ${
                  activeTab === 'login'
                    ? 'text-emerald-700 border-b-2 border-emerald-600 bg-background'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
                onClick={() => setActiveTab('login')}
              >
                <LogIn className="w-4 h-4" />
                Login
              </button>
              <button
                className={`flex-1 py-4 text-sm font-medium flex items-center justify-center gap-2 transition-colors ${
                  activeTab === 'register'
                    ? 'text-emerald-700 border-b-2 border-emerald-600 bg-background'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
                onClick={() => setActiveTab('register')}
              >
                <UserPlus className="w-4 h-4" />
                Register
              </button>
            </div>

            <CardContent className="p-6 md:p-8">
              <AnimatePresence mode="wait">
                {/* Login Form */}
                {activeTab === 'login' && (
                  <motion.form
                    key="login"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={handleLogin}
                    className="space-y-4"
                  >
                    <div className="space-y-2">
                      <Label htmlFor="login-email">Email Address</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="login-email"
                          type="email"
                          placeholder="you@example.com"
                          className="pl-10"
                          value={loginForm.email}
                          onChange={(e) => updateLogin('email', e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="login-password">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="login-password"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Enter your password"
                          className="pl-10 pr-10"
                          value={loginForm.password}
                          onChange={(e) => updateLogin('password', e.target.value)}
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Checkbox
                          id="remember"
                          checked={loginForm.remember}
                          onCheckedChange={(v) => updateLogin('remember', !!v)}
                        />
                        <Label htmlFor="remember" className="text-sm font-normal cursor-pointer">Remember me</Label>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowForgot(true)}
                        className="text-sm text-emerald-600 hover:underline"
                      >
                        Forgot Password?
                      </button>
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      disabled={loading}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg gap-2"
                    >
                      {loading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Signing in...
                        </>
                      ) : (
                        <>
                          <LogIn className="w-4 h-4" />
                          Sign In
                        </>
                      )}
                    </Button>

                    {/* Demo Credentials */}
                    <div className="mt-4">
                      <Separator className="mb-4" />
                      <p className="text-xs text-center text-muted-foreground mb-3">Demo Credentials</p>
                      <div className="space-y-2">
                        <div
                          className="flex items-center gap-3 p-3 bg-amber-50 border border-amber-200 rounded-lg cursor-pointer hover:bg-amber-100 transition-colors"
                          onClick={() => {
                            setLoginForm({ email: 'admin@gogreentours.com', password: 'admin123', remember: false });
                          }}
                        >
                          <Shield className="w-4 h-4 text-amber-600 flex-shrink-0" />
                          <div className="text-xs">
                            <p className="font-medium text-amber-800">Demo Admin</p>
                            <p className="text-amber-600">admin@gogreentours.com / admin123</p>
                          </div>
                        </div>
                        <div
                          className="flex items-center gap-3 p-3 bg-sky-50 border border-sky-200 rounded-lg cursor-pointer hover:bg-sky-100 transition-colors"
                          onClick={() => {
                            setLoginForm({ email: 'rahim@gmail.com', password: 'user123', remember: false });
                          }}
                        >
                          <User className="w-4 h-4 text-sky-600 flex-shrink-0" />
                          <div className="text-xs">
                            <p className="font-medium text-sky-800">Demo User</p>
                            <p className="text-sky-600">rahim@gmail.com / user123</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.form>
                )}

                {/* Register Form */}
                {activeTab === 'register' && (
                  <motion.form
                    key="register"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={handleRegister}
                    className="space-y-4"
                  >
                    <div className="space-y-2">
                      <Label htmlFor="reg-name">Full Name *</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="reg-name"
                          placeholder="John Doe"
                          className="pl-10"
                          value={registerForm.name}
                          onChange={(e) => updateRegister('name', e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="reg-email">Email Address *</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="reg-email"
                          type="email"
                          placeholder="you@example.com"
                          className="pl-10"
                          value={registerForm.email}
                          onChange={(e) => updateRegister('email', e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="reg-phone">Phone Number</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="reg-phone"
                          type="tel"
                          placeholder="+880 1700-000000"
                          className="pl-10"
                          value={registerForm.phone}
                          onChange={(e) => updateRegister('phone', e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="reg-password">Password *</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="reg-password"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Min. 6 characters"
                          className="pl-10 pr-10"
                          value={registerForm.password}
                          onChange={(e) => updateRegister('password', e.target.value)}
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="reg-confirm">Confirm Password *</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="reg-confirm"
                          type={showConfirmPassword ? 'text' : 'password'}
                          placeholder="Re-enter password"
                          className="pl-10 pr-10"
                          value={registerForm.confirmPassword}
                          onChange={(e) => updateRegister('confirmPassword', e.target.value)}
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <Checkbox
                        id="terms"
                        checked={registerForm.terms}
                        onCheckedChange={(v) => updateRegister('terms', !!v)}
                        className="mt-0.5"
                      />
                      <Label htmlFor="terms" className="text-sm font-normal leading-snug cursor-pointer">
                        I agree to the{' '}
                        <span className="text-emerald-600 hover:underline cursor-pointer">Terms of Service</span>
                        {' '}and{' '}
                        <span className="text-emerald-600 hover:underline cursor-pointer">Privacy Policy</span>
                      </Label>
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      disabled={loading}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg gap-2"
                    >
                      {loading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Creating Account...
                        </>
                      ) : (
                        <>
                          <UserPlus className="w-4 h-4" />
                          Create Account
                        </>
                      )}
                    </Button>

                    <p className="text-center text-sm text-muted-foreground">
                      Already have an account?{' '}
                      <button
                        type="button"
                        onClick={() => setActiveTab('login')}
                        className="text-emerald-600 hover:underline font-medium"
                      >
                        Sign In
                      </button>
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>

          {/* Back Link */}
          <div className="text-center mt-6">
            <button
              onClick={() => navigate('home')}
              className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1 mx-auto"
            >
              <ArrowRight className="w-3.5 h-3.5 rotate-180" />
              Back to Home
            </button>
          </div>
        </motion.div>
      </div>

      {/* Forgot Password Modal */}
      {showForgot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-background rounded-xl shadow-xl border max-w-sm w-full p-6"
          >
            <h3 className="text-lg font-semibold mb-2">Reset Password</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Enter your email address and we&apos;ll send you a link to reset your password.
            </p>
            <div className="space-y-3">
              <Input type="email" placeholder="Enter your email" />
              <Button onClick={handleForgotPassword} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">
                Send Reset Link
              </Button>
              <Button variant="ghost" onClick={() => setShowForgot(false)} className="w-full">
                Cancel
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
