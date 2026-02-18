import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sprout, MapPin, Layers, Ruler, Loader2, Save } from 'lucide-react';
import type { CropRecommendation } from '../services/ai';
import { generateCropPlan } from '../services/ai';
import { useAuth } from '../hooks/useAuth';
import { supabase, isDemoMode } from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Plan() {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        location: '',
        soilType: 'Loamy',
        landSize: ''
    });
    const [recommendations, setRecommendations] = useState<CropRecommendation[]>([]);
    const [saving, setSaving] = useState(false);

    const handleGenerate = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const data = await generateCropPlan(formData.location, formData.soilType, formData.landSize);
            setRecommendations(data);
            setStep(2);
        } catch (error) {
            alert("Failed to generate plan. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleSavePlan = async (crop: CropRecommendation) => {
        if (!user) return;
        setSaving(true);
        try {
            // ---------- DEMO MODE ----------
            if (isDemoMode) {
                // Simulate save locally
                await new Promise(resolve => setTimeout(resolve, 500)); // brief delay for UX
                navigate('/monitor');
                return;
            }

            // ---------- REAL MODE ----------
            const { error } = await supabase.from('plans').insert({
                user_id: user.id,
                crop_name: crop.name,
                location: formData.location,
                soil_data: { type: formData.soilType, size: formData.landSize },
                suitability_score: crop.score,
                created_at: new Date().toISOString()
            });

            if (error) throw error;
            navigate('/monitor');
        } catch (error: any) {
            console.error(error);
            alert('Failed to save plan: ' + error.message);
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <h1 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-600 bg-clip-text text-transparent">
                    AI Crop Planner
                </h1>
                <p className="text-gray-400 mt-2">Get personalized crop recommendations based on your soil and local climate.</p>
            </motion.div>

            {step === 1 && (
                <motion.form
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="bg-surface/50 backdrop-blur-xl border border-white/10 p-8 rounded-2xl space-y-6"
                    onSubmit={handleGenerate}
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm text-gray-300 font-medium">Farm Location</label>
                            <div className="relative">
                                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 h-5 w-5" />
                                <input
                                    required
                                    type="text"
                                    placeholder="e.g. Nagpur, India"
                                    className="w-full bg-background border border-white/10 rounded-xl py-3 pl-10 pr-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                    value={formData.location}
                                    onChange={e => setFormData({ ...formData, location: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm text-gray-300 font-medium">Land Size (Acres)</label>
                            <div className="relative">
                                <Ruler className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 h-5 w-5" />
                                <input
                                    required
                                    type="number"
                                    placeholder="e.g. 5"
                                    className="w-full bg-background border border-white/10 rounded-xl py-3 pl-10 pr-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                    value={formData.landSize}
                                    onChange={e => setFormData({ ...formData, landSize: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2 md:col-span-2">
                            <label className="text-sm text-gray-300 font-medium">Soil Type</label>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {['Clay', 'Sandy', 'Loamy', 'Silt', 'Peat', 'Chalky'].map((type) => (
                                    <div
                                        key={type}
                                        onClick={() => setFormData({ ...formData, soilType: type })}
                                        className={`cursor-pointer border rounded-xl p-4 flex flex-col items-center justify-center gap-2 transition-all ${formData.soilType === type ? 'bg-primary/20 border-primary text-primary' : 'bg-background border-white/10 hover:border-white/20'}`}
                                    >
                                        <Layers size={20} />
                                        <span className="text-sm font-medium">{type}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-primary hover:bg-green-500 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
                    >
                        {loading ? <Loader2 className="animate-spin" /> : <><Sprout /> Generate Plan</>}
                    </button>
                </motion.form>
            )}

            {step === 2 && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                >
                    <div className="flex justify-between items-center">
                        <h2 className="text-xl font-semibold text-white">Recommended Crops</h2>
                        <button
                            onClick={() => setStep(1)}
                            className="text-sm text-gray-400 hover:text-white"
                        >
                            Modify Inputs
                        </button>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                        {recommendations.map((crop, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-surface/50 backdrop-blur-xl border border-white/10 p-6 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-primary/50 transition-colors"
                            >
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="text-2xl font-bold text-white">{crop.name}</h3>
                                        <div className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs font-bold border border-green-500/20">
                                            {crop.score}% Match
                                        </div>
                                    </div>
                                    <p className="text-gray-300 mb-2">{crop.reason}</p>
                                    <div className="flex gap-4 text-sm text-gray-400">
                                        <span className="bg-white/5 px-3 py-1 rounded-lg">Est. Yield: {crop.yield}</span>
                                        <span className="bg-white/5 px-3 py-1 rounded-lg">Duration: {crop.duration}</span>
                                    </div>
                                </div>

                                <button
                                    onClick={() => handleSavePlan(crop)}
                                    disabled={saving}
                                    className="bg-white/5 hover:bg-primary hover:text-white text-gray-300 border border-white/10 px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2 whitespace-nowrap min-w-[140px] justify-center"
                                >
                                    {saving ? <Loader2 className="animate-spin" size={18} /> : <><Save size={18} /> Select Plan</>}
                                </button>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            )}
        </div>
    );
}
