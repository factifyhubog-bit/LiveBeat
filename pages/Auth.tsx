import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useStore } from '../services/store';
import { Icons } from '../constants';
import { UserRole } from '../types';

export const Auth: React.FC = () => {
  const navigate = useNavigate();
  const { login, signup, isLoading } = useStore();
  const [isLogin, setIsLogin] = useState(true);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);
  
  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all required fields.');
      return;
    }

    if (!isLogin && !name) {
      setError('Please enter your name.');
      return;
    }

    // Determine role (mock logic: email containing 'admin' gets admin, 'org' gets organizer)
    let role = UserRole.USER;
    if (email.includes('admin')) role = UserRole.ADMIN;
    else if (email.includes('org')) role = UserRole.ORGANIZER;

    let success = false;
    if (isLogin) {
      success = await login({ email, role });
    } else {
      success = await signup(name, email, role);
    }

    if (success) {
      navigate(-1); // Go back to previous page
    } else {
      setError('Authentication failed. Please check your credentials.');
    }
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotPasswordEmail) {
        setError('Please enter your email address.');
        return;
    }
    // Mock API call
    setResetSent(true);
    setError('');
  };

  if (showForgotPassword) {
      return (
        <div className="min-h-screen bg-[#0F0F0F] flex flex-col items-center justify-center p-4 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-brand-red/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[120px] pointer-events-none" />

            <div className="w-full max-w-md bg-[#1A1A1A] border border-gray-800 rounded-2xl shadow-2xl p-8 relative z-10">
                <div className="text-center mb-6">
                    <h2 className="text-2xl font-bold text-white mb-2">Reset Password</h2>
                    <p className="text-gray-400 text-sm">Enter your email to receive password reset instructions.</p>
                </div>

                {resetSent ? (
                    <div className="text-center space-y-4">
                        <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto text-green-500">
                             <Icons.Mail className="w-8 h-8" />
                        </div>
                        <p className="text-green-400 font-medium">Reset link sent to {forgotPasswordEmail}</p>
                        <button 
                            onClick={() => { setShowForgotPassword(false); setResetSent(false); setError(''); }}
                            className="text-gray-400 hover:text-white text-sm underline"
                        >
                            Back to Login
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleForgotPassword} className="space-y-4">
                         {error && (
                            <div className="bg-red-900/30 border border-red-900 text-red-200 text-xs p-3 rounded text-center">
                                {error}
                            </div>
                        )}
                        <div>
                            <label className="block text-xs font-bold text-gray-400 mb-1 ml-1 uppercase">Email Address</label>
                            <input 
                                type="email"
                                className="w-full bg-[#111] border border-gray-700 text-white text-sm rounded-lg focus:ring-brand-red focus:border-brand-red block w-full p-3 outline-none transition-colors"
                                placeholder="name@example.com"
                                value={forgotPasswordEmail}
                                onChange={(e) => setForgotPasswordEmail(e.target.value)}
                            />
                        </div>
                        <button 
                             type="submit"
                             className="w-full text-white bg-brand-red hover:bg-red-600 focus:ring-4 focus:outline-none focus:ring-red-900 font-bold rounded-lg text-sm px-5 py-3 text-center transition-all"
                        >
                            Send Reset Link
                        </button>
                         <div className="text-center mt-4">
                            <button 
                                type="button"
                                onClick={() => { setShowForgotPassword(false); setError(''); }}
                                className="text-gray-400 hover:text-white text-sm"
                            >
                                Back to Login
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
      );
  }

  return (
    <div className="min-h-screen bg-[#0F0F0F] flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-brand-red/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-md bg-[#1A1A1A] border border-gray-800 rounded-2xl shadow-2xl p-8 relative z-10">
        <div className="text-center mb-8">
           <h1 className="text-3xl font-extrabold mb-2 cursor-pointer" onClick={() => navigate('/')}>
             <span className="text-white">Live</span><span className="text-brand-red">Beat</span>
           </h1>
           <p className="text-gray-400 text-sm">
             {isLogin ? 'Welcome back! Login to continue.' : 'Create an account to book tickets.'}
           </p>
        </div>

        {error && (
          <div className="bg-red-900/30 border border-red-900 text-red-200 text-sm p-3 rounded mb-6 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
           {!isLogin && (
             <div>
               <label className="block text-xs font-bold text-gray-400 mb-1 ml-1 uppercase">Full Name</label>
               <div className="relative">
                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                   <Icons.User className="h-4 w-4 text-gray-500" />
                 </div>
                 <input 
                   type="text"
                   className="w-full bg-[#111] border border-gray-700 text-white text-sm rounded-lg focus:ring-brand-red focus:border-brand-red block w-full pl-10 p-3 outline-none transition-colors"
                   placeholder="John Doe"
                   value={name}
                   onChange={(e) => setName(e.target.value)}
                 />
               </div>
             </div>
           )}

           <div>
             <label className="block text-xs font-bold text-gray-400 mb-1 ml-1 uppercase">Email Address</label>
             <div className="relative">
               <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                 <Icons.Mail className="h-4 w-4 text-gray-500" />
               </div>
               <input 
                 type="email"
                 className="w-full bg-[#111] border border-gray-700 text-white text-sm rounded-lg focus:ring-brand-red focus:border-brand-red block w-full pl-10 p-3 outline-none transition-colors"
                 placeholder="name@example.com"
                 value={email}
                 onChange={(e) => setEmail(e.target.value)}
               />
             </div>
           </div>

           <div>
             <label className="block text-xs font-bold text-gray-400 mb-1 ml-1 uppercase">Password</label>
             <div className="relative">
               <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                 <Icons.Lock className="h-4 w-4 text-gray-500" />
               </div>
               <input 
                 type="password"
                 className="w-full bg-[#111] border border-gray-700 text-white text-sm rounded-lg focus:ring-brand-red focus:border-brand-red block w-full pl-10 p-3 outline-none transition-colors"
                 placeholder="••••••••"
                 value={password}
                 onChange={(e) => setPassword(e.target.value)}
               />
             </div>
             {isLogin && (
                 <div className="flex justify-end mt-1">
                     <button type="button" onClick={() => setShowForgotPassword(true)} className="text-xs text-brand-red hover:underline">Forgot Password?</button>
                 </div>
             )}
           </div>

           <button 
             type="submit" 
             disabled={isLoading}
             className="w-full text-white bg-brand-red hover:bg-red-600 focus:ring-4 focus:outline-none focus:ring-red-900 font-bold rounded-lg text-sm px-5 py-3 text-center transition-all mt-4 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center shadow-lg shadow-brand-red/20"
           >
             {isLoading ? <Icons.Sparkles className="animate-spin w-5 h-5" /> : (isLogin ? 'Login' : 'Create Account')}
           </button>
        </form>

        <div className="mt-6 text-center">
           <p className="text-gray-400 text-sm">
             {isLogin ? "Don't have an account?" : "Already have an account?"} {' '}
             <button 
               onClick={() => { setIsLogin(!isLogin); setError(''); }}
               className="text-brand-red hover:underline font-semibold"
             >
               {isLogin ? 'Sign up' : 'Login'}
             </button>
           </p>
        </div>
      </div>
    </div>
  );
};