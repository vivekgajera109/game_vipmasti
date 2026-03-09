import { useState } from 'react';
import { supabase } from '../utils/supabase';

export default function AuthModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [mode, setMode] = useState<'login' | 'signup'>('login');
    const [message, setMessage] = useState('');

    if (!isOpen) return null;

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            if (mode === 'signup') {
                const { error } = await supabase.auth.signUp({ email, password });
                if (error) throw error;
                setMessage('Check your email for the confirmation link!');
            } else {
                const { error } = await supabase.auth.signInWithPassword({ email, password });
                if (error) throw error;
                onClose();
            }
        } catch (error: any) {
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-[#030b18]/80 backdrop-blur-sm" onClick={onClose}></div>

            <div className="relative w-full max-w-md glass-solaris rounded-[40px] p-8 sm:p-10 animate-in zoom-in duration-300">
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 text-gray-400 hover:text-white transition"
                >
                    ✕
                </button>

                <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-cyan-400 mb-2 uppercase tracking-tighter">
                    {mode === 'login' ? 'Welcome Back!' : 'Join PlayNexa'}
                </h2>
                <p className="text-gray-400 text-sm mb-8">
                    {mode === 'login' ? 'Sign in to sync your favorites across devices.' : 'Create an account to keep your progress safe.'}
                </p>

                <form onSubmit={handleAuth} className="space-y-4">
                    <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Email Address</label>
                        <input
                            required
                            type="email"
                            placeholder="name@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full glass-solaris-light rounded-[18px] py-4 px-5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition placeholder:text-gray-700"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Password</label>
                        <input
                            required
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full glass-solaris-light rounded-[18px] py-4 px-5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition placeholder:text-gray-700"
                        />
                    </div>

                    {message && (
                        <p className={`text-sm ${message.includes('Check') ? 'text-green-400' : 'text-red-400'}`}>
                            {message}
                        </p>
                    )}

                    <button
                        disabled={loading}
                        className="w-full bg-aurora-primary text-white font-black py-5 rounded-[20px] hover:scale-[1.02] active:scale-95 transition disabled:opacity-50 shadow-2xl shadow-indigo-600/30 uppercase tracking-[0.2em] text-sm"
                    >
                        {loading ? 'Processing...' : mode === 'login' ? 'Login' : 'Sign Up'}
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <button
                        onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
                        className="text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-indigo-400 transition"
                    >
                        {mode === 'login' ? "Don't have an account? Sign Up" : "Already have an account? Login"}
                    </button>
                </div>
            </div>
        </div>
    );
}
