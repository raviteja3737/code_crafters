import { useWeather } from '../hooks/useWeather';
import { useAuth } from '../hooks/useAuth';
import { CloudRain, Droplets, Wind, AlertTriangle, ArrowRight, Sun, Sprout } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Dashboard() {
    const { user } = useAuth();
    const { weather, loading: weatherLoading } = useWeather();

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-6"
        >
            <motion.div variants={item} className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
                        Dashboard
                    </h1>
                    <p className="text-gray-400 mt-1">Welcome back, {user?.user_metadata?.full_name || user?.email?.split('@')[0]}</p>
                </div>
                <Link to="/plan" className="bg-primary/10 hover:bg-primary/20 text-primary px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                    + Add New Crop
                </Link>
            </motion.div>

            {/* Weather Section */}
            <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-xl border border-white/10 p-6 rounded-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                        {weather?.condition.includes('Rain') ? <CloudRain size={120} /> : <Sun size={120} />}
                    </div>

                    <div className="relative z-10">
                        <h3 className="text-lg font-medium text-blue-200 mb-4">Weather Insight</h3>
                        {weatherLoading ? (
                            <div className="h-24 animate-pulse bg-white/5 rounded-lg"></div>
                        ) : (
                            <div className="flex items-center justify-between">
                                <div>
                                    <div className="text-5xl font-bold text-white mb-2">{weather?.temp}°C</div>
                                    <div className="text-xl text-blue-100 flex items-center gap-2">
                                        {weather?.condition} • {weather?.location}
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3 text-blue-100 bg-white/5 px-4 py-2 rounded-lg">
                                        <Droplets size={18} />
                                        <span>{weather?.humidity}% Humidity</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-blue-100 bg-white/5 px-4 py-2 rounded-lg">
                                        <Wind size={18} />
                                        <span>{weather?.windSpeed} km/h Wind</span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Alerts Section */}
                <div className="bg-surface/50 backdrop-blur-xl border border-white/10 p-6 rounded-2xl">
                    <h3 className="text-lg font-medium text-gray-200 mb-4 flex items-center gap-2">
                        <AlertTriangle className="text-yellow-500" size={20} />
                        Recent Alerts
                    </h3>
                    <div className="space-y-4">
                        <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                            <p className="text-yellow-200 text-sm font-medium">High Heat Alert</p>
                            <p className="text-yellow-200/60 text-xs mt-1">Temperature expected to rise above 38°C today.</p>
                        </div>
                        <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                            <p className="text-blue-200 text-sm font-medium">Irrigation Needed</p>
                            <p className="text-blue-200/60 text-xs mt-1">Soil moisture is low in Field A.</p>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Active Crops Summary */}
            <motion.div variants={item}>
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold text-white">Your Crops</h3>
                    <Link to="/monitor" className="text-primary text-sm hover:underline flex items-center gap-1">
                        View All <ArrowRight size={14} />
                    </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Mock Data for now */}
                    {[1, 2].map((i) => (
                        <div key={i} className="bg-surface/50 backdrop-blur-xl border border-white/10 p-5 rounded-2xl hover:border-primary/50 transition-colors cursor-pointer group">
                            <div className="flex justify-between items-start mb-4">
                                <div className="bg-green-500/20 text-green-400 p-2 rounded-lg">
                                    <Sprout size={24} />
                                </div>
                                <span className="text-xs bg-green-500/10 text-green-400 px-2 py-1 rounded-full border border-green-500/20">
                                    Healthy
                                </span>
                            </div>
                            <h4 className="text-lg font-semibold text-white">Wheat (Plot {i})</h4>
                            <p className="text-gray-400 text-sm mb-4">Planted 15 days ago</p>
                            <div className="w-full bg-gray-700 h-2 rounded-full overflow-hidden">
                                <div className="bg-primary h-full w-[45%]"></div>
                            </div>
                            <p className="text-right text-xs text-gray-500 mt-2">45% to harvest</p>
                        </div>
                    ))}

                    <Link to="/plan" className="border border-dashed border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center text-gray-400 hover:text-primary hover:border-primary/50 transition-colors h-full min-h-[180px]">
                        <div className="bg-white/5 p-3 rounded-full mb-3 group-hover:bg-primary/20">
                            <Sprout size={24} />
                        </div>
                        <span className="font-medium">Plan New Crop</span>
                    </Link>
                </div>
            </motion.div>
        </motion.div>
    );
}
