import { useState } from 'react';
import { X, Mail, Lock, Building2, User } from 'lucide-react';
import { createUserWithEmailAndPassword, fetchSignInMethodsForEmail, signInWithEmailAndPassword } from 'firebase/auth';
import { auth, createUserProfile, addCompany } from '../firebase';

interface CompanyLoginModalProps {
  onClose: () => void;
  initialMode?: 'login' | 'register';
}

export function CompanyLoginModal({ onClose, initialMode = 'login' }: CompanyLoginModalProps) {
  const [isLogin, setIsLogin] = useState(initialMode === 'login');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    companyName: '',
    contactName: '',
    confirmPassword: ''
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isLogin) {
      // Handle login
      try {
        const cred = await signInWithEmailAndPassword(auth, formData.email, formData.password);
        console.log('✅ Company logged in:', cred.user.uid);
        alert('Company login successful');
        onClose();
      } catch (err: any) {
        console.error('❌ Company login error:', err.code, err.message);
        alert(err.message);
      }
    } else {
      // Handle registration
      if (formData.password !== formData.confirmPassword) {
        alert('Passwords do not match');
        return;
      }
      
      if (!formData.companyName || !formData.contactName || !formData.email || !formData.password) {
        alert('Please fill in all fields');
        return;
      }
      
      if (submitting) return;
      setSubmitting(true);
      try {
        // Check if email already exists
        const methods = await fetchSignInMethodsForEmail(auth, formData.email);
        console.log('fetchSignInMethodsForEmail (company):', formData.email, methods);
        if (methods && methods.length > 0) {
          alert('An account with this email already exists. Please login or use a different email.');
          return;
        }

        const cred = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
        console.log('✅ Company Firebase uid:', cred.user.uid);

        // Create user profile in Firestore
        await createUserProfile(cred.user.uid, {
          userType: 'company',
          companyName: formData.companyName,
          contactName: formData.contactName,
          email: formData.email
        });

        // Also add a company document so company metadata is searchable
        try {
          await addCompany({
            name: formData.companyName,
            contactName: formData.contactName,
            email: formData.email,
            createdBy: cred.user.uid
          });
        } catch (companyErr) {
          console.error('❌ Error creating company document:', companyErr);
        }

        alert('Company account created successfully! 🎉');
        onClose();
      } catch (err: any) {
        console.error('❌ Firebase error (company register):', err);
        if (err?.code === 'auth/email-already-in-use') {
          alert('This email is already registered. Try logging in instead.');
        } else {
          alert(err.message || 'Registration failed');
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
            {isLogin ? 'Company Login' : 'Company Registration'}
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
              <>
                <div>
                  <label className="block text-gray-700 mb-2">
                    Company Name
                  </label>
                  <div className="relative">
                    <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      id="companyName"
                      type="text"
                      placeholder="Enter company name"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">
                    Contact Person
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      id="contactName"
                      type="text"
                      placeholder="Enter contact person name"
                      value={formData.contactName}
                      onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      required
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-gray-700 mb-2">
                Company Email
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="companyEmail"
                  type="email"
                  placeholder="company@example.com"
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
                  id="companyPassword"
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
            className={`w-full mt-6 px-6 py-3 ${submitting ? 'opacity-50 cursor-not-allowed' : ''} bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors`}
          >
            {submitting ? (isLogin ? 'Logging in...' : 'Creating account...') : (isLogin ? 'Login' : 'Register Company')}
          </button>

          <div className="text-center mt-4">
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-gray-600 hover:text-black"
            >
              {isLogin ? "Don't have an account? " : "Already registered? "}
              <span className="text-green-600">
                {isLogin ? 'Register' : 'Login'}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
