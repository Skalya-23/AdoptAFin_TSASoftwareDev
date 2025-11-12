'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signUpAction } from '@/DB-Access/authActions';
import { useToast } from '@/hooks/use-toast';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Fish, Mail, Lock, User, Eye, EyeOff } from 'lucide-react';

// Static particle data to avoid hydration issues
const particleData = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: (i * 5.3) % 100,
  top: (i * 7.7) % 100,
  duration: 3 + (i % 3),
  delay: (i * 0.1) % 2,
}));

export default function SignUpComponent() {
  const { toast } = useToast();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    setMounted(true);
  }, []);

  const calculatePasswordStrength = (pass: string) => {
    if (!pass) return { strength: 0, label: '' };
    let strength = 0;
    if (pass.length >= 8) strength += 1;
    if (pass.length >= 12) strength += 1;
    if (/[A-Z]/.test(pass)) strength += 1;
    if (/[a-z]/.test(pass)) strength += 1;
    if (/[0-9]/.test(pass)) strength += 1;
    if (/[^A-Za-z0-9]/.test(pass)) strength += 1;
    const normalized = Math.min(Math.floor((strength / 6) * 4), 4);
    const labels = ['Weak', 'Fair', 'Good', 'Strong', 'Very Strong'];
    return { strength: normalized, label: labels[normalized] };
  };

  const passwordStrength = calculatePasswordStrength(formData.password);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setIsLoading(true);

    const { name, email, password, confirmPassword } = formData;
    const newErrors: { [key: string]: string } = {};

    if (!name.trim()) newErrors.name = 'Name is required';
    if (!email.trim()) newErrors.email = 'Email is required';
    if (!password) newErrors.password = 'Password is required';
    else if (password.length < 8) newErrors.password = 'Password must be at least 8 characters';
    else if (calculatePasswordStrength(password).strength < 3) newErrors.password = 'Password must be at least "Strong"';
    if (password !== confirmPassword) newErrors.confirmPassword = 'Passwords do not match';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsLoading(false);
      return;
    }

    const form = new FormData();
    form.set('name', name);
    form.set('email', email);
    form.set('password', password);
    form.set('confirmPassword', confirmPassword);

    const { status, message } = await signUpAction(form);

    if (status === 'error') {
      toast({ title: 'Error', description: message, variant: 'destructive' });
      setIsLoading(false);
      return;
    }

    toast({ title: 'Success', description: message, variant: 'default' });
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 w-[100%] mt-10">
      {mounted && (
        <div className="absolute inset-0 overflow-hidden">
          {particleData.map((particle) => (
            <motion.div
              key={particle.id}
              className="absolute w-2 h-2 bg-cyan-300/30 rounded-full"
              style={{
                left: `${particle.left}%`,
                top: `${particle.top}%`,
              }}
              animate={{ y: [0, -20, 0], opacity: [0.3, 0.8, 0.3] }}
              transition={{
                duration: particle.duration,
                repeat: Infinity,
                delay: particle.delay,
              }}
            />
          ))}
        </div>
      )}

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="w-full max-w-md relative z-10">
        <Card className="p-8 bg-slate-800/95 backdrop-blur-sm border-slate-700/50 shadow-2xl">
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center space-x-2 mb-4">
              <div className="p-2 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-lg">
                <Fish className="h-6 w-6 text-cyan-50" />
              </div>
              <span className="text-xl font-bold text-cyan-50">Adopt-a-Fin</span>
            </Link>
            <h1 className="text-2xl font-bold text-cyan-50 mb-2 font-love-ya">Join Our Mission</h1>
          </div>

          {Object.values(errors).length > 0 && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-400/30 rounded-lg text-red-400 text-sm">
              {Object.values(errors)[0]}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            {['name', 'email', 'password', 'confirmPassword'].map((field, i) => (
              <div key={field}>
                <Label htmlFor={field} className="text-sm font-medium text-slate-300 capitalize">
                  {field === 'confirmPassword' ? 'Confirm Password' : field === 'name' ? 'Full Name' : field.charAt(0).toUpperCase() + field.slice(1)}
                </Label>
                <div className="relative mt-1">
                  {(field === 'name' && <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />) ||
                    (field === 'email' && <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />) ||
                    (field.includes('password') && <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />)}

                  <Input
                    id={field}
                    type={field.includes('password') ? (field === 'password' ? (showPassword ? 'text' : 'password') : showConfirmPassword ? 'text' : 'password') : 'text'}
                    required
                    value={formData[field as keyof typeof formData]}
                    onChange={(e) => setFormData({ ...formData, [field]: e.target.value })}
                    className="pl-10 pr-10 bg-slate-700/50 border-slate-600/50 text-cyan-100 placeholder-slate-400 focus:border-teal-500 focus:ring-teal-500/20"
                    placeholder={field === 'confirmPassword' ? 'Confirm your password' : field === 'name' ? 'Your full name' : field === 'email' ? 'your@email.com' : 'Create a password'}
                  />

                  {field === 'password' && (
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-300">
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  )}

                  {field === 'confirmPassword' && (
                    <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-300">
                      {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  )}
                </div>
              </div>
            ))}

            {formData.password && (
              <div className="mt-1 mb-4">
                <div className="flex h-1 gap-1 mb-1">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className={`h-full w-1/4 rounded-full transition-all duration-300 ${i < passwordStrength.strength ? (i === 0 ? 'bg-red-500' : i === 1 ? 'bg-orange-500' : i === 2 ? 'bg-yellow-500' : 'bg-primary-500') : 'bg-gray-700'}`}></div>
                  ))}
                </div>
                <p className={`text-xs transition-colors duration-300 ${passwordStrength.strength === 0 ? 'text-red-500' : passwordStrength.strength <= 2 ? 'text-yellow-500' : 'text-primary-400'}`}>{passwordStrength.label}</p>
              </div>
            )}

            <Button type="submit" disabled={isLoading} className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-cyan-50 h-12 border-0">
              {isLoading ? 'Creating account...' : 'Create Account'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-slate-300">
              Already have an account?{' '}
              <Link href="/sign-in" className="text-teal-400 hover:text-teal-300 font-medium">
                Sign in
              </Link>
            </p>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
