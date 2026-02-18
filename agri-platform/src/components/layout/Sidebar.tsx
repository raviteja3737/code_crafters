import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Sprout, Activity, Store, User, LogOut, Leaf } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import clsx from 'clsx';

const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Plan', path: '/plan', icon: Sprout },
    { name: 'Monitor', path: '/monitor', icon: Activity },
    { name: 'Sell', path: '/sell', icon: Store },
    { name: 'Profile', path: '/profile', icon: User },
];

export default function Sidebar() {
    const { signOut } = useAuth();

    return (
        <>
            {/* Desktop Sidebar */}
            <div className="hidden md:flex flex-col w-64 bg-surface/50 backdrop-blur-xl border-r border-white/10 h-screen fixed left-0 top-0 z-50">
                <div className="p-6 flex items-center gap-3">
                    <div className="bg-primary/20 p-2 rounded-lg">
                        <Leaf className="h-6 w-6 text-primary" />
                    </div>
                    <span className="text-xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                        Agri AI
                    </span>
                </div>

                <nav className="flex-1 px-4 space-y-2 mt-4">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                clsx(
                                    'flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group',
                                    isActive
                                        ? 'bg-primary text-white shadow-lg shadow-primary/20'
                                        : 'text-gray-400 hover:bg-white/5 hover:text-white'
                                )
                            }
                        >
                            <item.icon className="h-5 w-5" />
                            <span className="font-medium">{item.name}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="p-4 border-t border-white/10">
                    <button
                        onClick={() => signOut()}
                        className="flex items-center gap-3 px-4 py-3 w-full text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-colors"
                    >
                        <LogOut className="h-5 w-5" />
                        <span className="font-medium">Sign Out</span>
                    </button>
                </div>
            </div>

            {/* Mobile Bottom Bar */}
            <div className="md:hidden fixed bottom-0 left-0 right-0 bg-surface/80 backdrop-blur-xl border-t border-white/10 z-50 px-6 py-3 flex justify-between items-center">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            clsx(
                                'flex flex-col items-center gap-1 p-2 rounded-lg transition-colors',
                                isActive ? 'text-primary' : 'text-gray-500 hover:text-gray-300'
                            )
                        }
                    >
                        <item.icon className="h-6 w-6" />
                        <span className="text-[10px] font-medium">{item.name}</span>
                    </NavLink>
                ))}
                <button
                    onClick={() => signOut()}
                    className="flex flex-col items-center gap-1 p-2 text-gray-500 hover:text-red-400"
                >
                    <LogOut className="h-6 w-6" />
                    <span className="text-[10px] font-medium">Out</span>
                </button>
            </div>
        </>
    );
}
