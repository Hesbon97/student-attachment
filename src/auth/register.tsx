// src/auth/register.tsx
import { useState } from "react";
import { createUserWithEmailAndPassword, fetchSignInMethodsForEmail } from "firebase/auth";
import { auth, createUserProfile } from "../firebase";

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    console.log("*** REGISTER ***", { email, password });
    if (!email || !password) return alert("Missing email or password");
    try {
      const methods = await fetchSignInMethodsForEmail(auth, email);
      console.log('fetchSignInMethodsForEmail (register page):', email, methods);
      if (methods && methods.length > 0) {
        alert('An account with this email already exists. Please login or use a different email.');
        return;
      }

      const cred = await createUserWithEmailAndPassword(auth, email, password);
      console.log("✅ Firebase uid:", cred.user.uid);

      // create a basic user profile document
      try {
        await createUserProfile(cred.user.uid, { userType: 'student', email });
      } catch (profileErr) {
        console.error('❌ Error creating profile after register:', profileErr);
      }

      alert("Account created 🎉");
    } catch (err: any) {
      console.error("❌ Firebase error (register page):", err);
      if (err?.code === 'auth/email-already-in-use') {
        alert('This email is already registered. Try logging in instead.');
      } else {
        alert(err.message || 'Registration failed');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="card w-full max-w-md shadow-2xl bg-white">
        <div className="card-body">
          <h2 className="card-title text-2xl justify-center">Create Student Account</h2>

          <label className="label"><span className="label-text">Email</span></label>
          <input
            type="email"
            placeholder="you@student.uok.ac.ke"
            className="input input-bordered"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label className="label"><span className="label-text">Password</span></label>
          <input
            type="password"
            placeholder="••••••••"
            className="input input-bordered"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="btn btn-primary w-full mt-4" onClick={handleRegister}>
            Register
          </button>
        </div>
      </div>
    </div>
  );
};

export default Register;