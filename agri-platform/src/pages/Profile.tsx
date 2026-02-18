import { useAuth } from '../hooks/useAuth';
import { User, Mail, LogOut } from 'lucide-react';

export default function Profile() {
    const { user, signOut } = useAuth();

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <h1 className="text-3xl font-bold text-white">My Profile</h1>

            <div className="bg-surface/50 backdrop-blur-xl border border-white/10 p-8 rounded-2xl space-y-6">
                <div className="flex items-center gap-4">
                    <div className="h-20 w-20 bg-primary/20 rounded-full flex items-center justify-center text-primary">
                        <User size={40} />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-white">{user?.user_metadata?.full_name || 'Farmer'}</h2>
                        <p className="text-gray-400 flex items-center gap-2 mt-1">
                            <Mail size={16} /> {user?.email}
                        </p>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-6">
                    <h3 className="text-lg font-medium text-white mb-4">Account Settings</h3>
                    <div className="space-y-2">
                        <button className="w-full text-left px-4 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-gray-300 transition-colors">
                            Edit Profile
                        </button>
                        <button className="w-full text-left px-4 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-gray-300 transition-colors">
                            Notification Preferences
                        </button>
                        <button className="w-full text-left px-4 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-gray-300 transition-colors">
                            Help & Support
                        </button>
                    </div>
                </div>

                <button
                    onClick={() => signOut()}
                    className="w-full bg-red-500/10 hover:bg-red-500/20 text-red-500 font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2 mt-4 border border-red-500/20"
                >
                    <LogOut size={20} /> Sign Out
                </button>
            </div>
        </div>
    );
}
