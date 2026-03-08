import { useState } from 'react';
import { X, Mail, Lock, User } from 'lucide-react';
import { createUserWithEmailAndPassword, fetchSignInMethodsForEmail, signInWithEmailAndPassword } from 'firebase/auth';
import { auth, createUserProfile } from '../firebase';
import { toast } from 'sonner';

interface StudentLoginModalProps {
  onClose: () => void;
  initialMode?: 'login' | 'register';
  onLoginSuccess?: () => void;
}

export function StudentLoginModal({ onClose, initialMode = 'login', onLoginSuccess }: StudentLoginModalProps) {
  const [isLogin, setIsLogin] = useState(initialMode === 'login');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    confirmPassword: ''
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isLogin) {
      // Handle login
      try {
        const cred = await signInWithEmailAndPassword(auth, formData.email, formData.password);
        console.log('✅ Logged in:', cred.user.uid);
        
        // Show welcome toast with Continue button
        toast.custom((t) => (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center justify-between gap-4 shadow-lg">
            <span className="text-green-900 font-medium">Login successful! Welcome back!</span>
            <button
              onClick={() => {
                toast.dismiss(t);
                onClose();
                setTimeout(() => {
                  onLoginSuccess?.();
                }, 500);
              }}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium whitespace-nowrap flex-shrink-0"
            >
              Continue
            </button>
          </div>
        ));
        
        onClose();
        // Also trigger callback after a short delay as backup
        setTimeout(() => {
          onLoginSuccess?.();
        }, 500);
      } catch (err: any) {
        console.error('❌ Login error:', err.code, err.message);
        toast.error(err.message || 'Login failed');
      }
    } else {
      // Handle registration
      if (formData.password !== formData.confirmPassword) {
        toast.error('Passwords do not match');
        return;
      }
      
      if (!formData.name || !formData.email || !formData.password) {
        toast.error('Please fill in all fields');
        return;
      }
      
      if (submitting) return; // prevent double submit
      setSubmitting(true);
      try {
        // Check if email already exists
        const methods = await fetchSignInMethodsForEmail(auth, formData.email);
        console.log('fetchSignInMethodsForEmail (student):', formData.email, methods);
        if (methods && methods.length > 0) {
          toast.error('An account with this email already exists. Please login or use a different email.');
          return;
        }

        const cred = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
        console.log('✅ Firebase uid:', cred.user.uid);

        // Create user profile in Firestore
        await createUserProfile(cred.user.uid, {
          userType: 'student',
          name: formData.name,
          email: formData.email
        });

        // Show success toast with Continue button
        toast.custom((t) => (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center justify-between gap-4 shadow-lg">
            <span className="text-green-900 font-medium">Account created successfully! 🎉</span>
            <button
              onClick={() => {
                toast.dismiss(t);
                onClose();
                setTimeout(() => {
                  onLoginSuccess?.();
                }, 500);
              }}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium whitespace-nowrap flex-shrink-0"
            >
              Continue
            </button>
          </div>
        ));
        
        onClose();
        // Also trigger callback after a short delay as backup
        setTimeout(() => {
          onLoginSuccess?.();
        }, 500);
      } catch (err: any) {
        console.error('❌ Firebase error (student register):', err);
        if (err?.code === 'auth/email-already-in-use') {
          toast.error('This email is already registered. Try logging in instead.');
        } else {
          toast.error(err.message || 'Registration failed');
        }
      } finally {
        setSubmitting(false);
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-black">
            {isLogin ? 'Student Login' : 'Student Registration'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-gray-700 mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    id="studentName"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="studentEmail"
                  type="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="studentPassword"
                  type="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            {!isLogin && (
              <div>
                <label className="block text-gray-700 mb-2">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>
            )}
          </div>

          {isLogin && (
            <div className="flex items-center justify-between mt-4">
              <label className="flex items-center gap-2 text-gray-600">
                <input type="checkbox" className="w-4 h-4 text-green-600 rounded" />
                <span className="text-sm">Remember me</span>
              </label>
              <button type="button" className="text-green-600 text-sm hover:underline">
                Forgot password?
              </button>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className={`w-full mt-6 px-6 py-3 ${submitting ? 'opacity-50 cursor-not-allowed' : ''} bg-black text-white rounded-lg hover:bg-gray-800 transition-colors`}
          >
            {submitting ? (isLogin ? 'Logging in...' : 'Creating account...') : (isLogin ? 'Login' : 'Register')}
          </button>

          <div className="text-center mt-4">
            <p className="text-gray-600 text-sm">
              {isLogin ? "Don't have an account? " : 'Already have an account? '}
              <button
                type="button"
                className="text-green-600 hover:underline font-medium"
                onClick={() => setIsLogin(!isLogin)}
              >
                {isLogin ? 'Register' : 'Login'}
              </button>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
