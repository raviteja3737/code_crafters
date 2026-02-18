import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sprout, AlertTriangle, CheckCircle, Loader2, Camera, X } from 'lucide-react';
import { analyzePlantDisease } from '../services/ai';
import type { DiseaseAnalysis } from '../services/ai';
import { supabase, isDemoMode } from '../services/api';
import { useAuth } from '../hooks/useAuth';
import clsx from 'clsx';
import type { CropPlan } from '../types';

// Mock crops for demo mode
const DEMO_CROPS: CropPlan[] = [
    {
        id: 'demo-1',
        user_id: 'demo-user-001',
        crop_name: 'Wheat (Rabi)',
        location: 'Nagpur, Maharashtra',
        soil_type: 'Loamy',
        suitability_score: 95,
        created_at: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
        id: 'demo-2',
        user_id: 'demo-user-001',
        crop_name: 'Mustard',
        location: 'Jaipur, Rajasthan',
        soil_type: 'Sandy',
        suitability_score: 88,
        created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
        id: 'demo-3',
        user_id: 'demo-user-001',
        crop_name: 'Chickpea',
        location: 'Bhopal, MP',
        soil_type: 'Clay',
        suitability_score: 82,
        created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
];

export default function Monitor() {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState<'crops' | 'disease'>('crops');

    // My Crops State
    const [crops, setCrops] = useState<CropPlan[]>([]);
    const [loadingCrops, setLoadingCrops] = useState(true);

    // Disease Check State
    const [selectedImage, setSelectedImage] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [analyzing, setAnalyzing] = useState(false);
    const [result, setResult] = useState<DiseaseAnalysis | null>(null);

    useEffect(() => {
        if (user && activeTab === 'crops') {
            fetchCrops();
        }
    }, [user, activeTab]);

    const fetchCrops = async () => {
        // ---------- DEMO MODE ----------
        if (isDemoMode) {
            setCrops(DEMO_CROPS);
            setLoadingCrops(false);
            return;
        }

        // ---------- REAL MODE ----------
        try {
            const { data, error } = await supabase
                .from('plans')
                .select('*')
                .eq('user_id', user?.id)
                .order('created_at', { ascending: false });

            if (error) throw error;
            setCrops(data || []);
        } catch (error) {
            console.error('Error fetching crops:', error);
        } finally {
            setLoadingCrops(false);
        }
    };

    const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setSelectedImage(file);
            setPreviewUrl(URL.createObjectURL(file));
            setResult(null);
        }
    };

    const handleAnalyze = async () => {
        if (!selectedImage) return;
        setAnalyzing(true);
        try {
            const analysis = await analyzePlantDisease(selectedImage);
            setResult(analysis);

            // Save to health logs (skip in demo mode)
            if (!isDemoMode) {
                await supabase.from('health_logs').insert({
                    user_id: user?.id,
                    image_url: 'todo-impl-storage-upload',
                    diagnosis: analysis.diagnosis,
                    treatment: analysis.treatment,
                    confidence: analysis.confidence
                });
            }

        } catch (error) {
            alert("Analysis failed. Please try again.");
        } finally {
            setAnalyzing(false);
        }
    };

    const clearImage = () => {
        setSelectedImage(null);
        setPreviewUrl(null);
        setResult(null);
    };

    return (
        <div className="space-y-6">
            <div className="flex gap-4 border-b border-white/10">
                <button
                    onClick={() => setActiveTab('crops')}
                    className={clsx(
                        "px-4 py-3 font-medium transition-colors border-b-2",
                        activeTab === 'crops' ? "border-primary text-primary" : "border-transparent text-gray-400 hover:text-white"
                    )}
                >
                    My Crops
                </button>
                <button
                    onClick={() => setActiveTab('disease')}
                    className={clsx(
                        "px-4 py-3 font-medium transition-colors border-b-2",
                        activeTab === 'disease' ? "border-primary text-primary" : "border-transparent text-gray-400 hover:text-white"
                    )}
                >
                    Disease Detection
                </button>
            </div>

            <div className="min-h-[400px]">
                {activeTab === 'crops' && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        {loadingCrops ? (
                            <div className="col-span-full flex justify-center py-20">
                                <Loader2 className="animate-spin text-primary" size={32} />
                            </div>
                        ) : crops.length === 0 ? (
                            <div className="col-span-full text-center py-20 text-gray-400 bg-surface/30 rounded-2xl border border-white/5">
                                <Sprout size={48} className="mx-auto mb-4 opacity-50" />
                                <p>No crops planned yet.</p>
                                <a href="/plan" className="text-primary hover:underline mt-2 inline-block">Start Planning</a>
                            </div>
                        ) : (
                            crops.map((crop) => (
                                <div key={crop.id} className="bg-surface/50 backdrop-blur-xl border border-white/10 p-6 rounded-2xl hover:border-primary/50 transition-colors">
                                    <div className="flex justify-between items-start mb-4">
                                        <h3 className="text-xl font-bold text-white">{crop.crop_name}</h3>
                                        <div className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-bold">
                                            Active
                                        </div>
                                    </div>
                                    <div className="space-y-2 text-sm text-gray-300">
                                        <p><span className="text-gray-500">Location:</span> {crop.location}</p>
                                        <p><span className="text-gray-500">Date:</span> {new Date(crop.created_at).toLocaleDateString()}</p>
                                    </div>
                                </div>
                            ))
                        )}
                    </motion.div>
                )}

                {activeTab === 'disease' && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="max-w-2xl mx-auto space-y-8"
                    >
                        <div className="bg-surface/50 backdrop-blur-xl border border-white/10 p-8 rounded-2xl text-center">
                            {!selectedImage ? (
                                <div className="border-2 border-dashed border-white/20 rounded-xl p-12 hover:border-primary/50 transition-colors">
                                    <input
                                        type="file"
                                        className="hidden"
                                        id="imageUpload"
                                        accept="image/*"
                                        onChange={handleImageSelect}
                                    />
                                    <label htmlFor="imageUpload" className="cursor-pointer flex flex-col items-center gap-4">
                                        <div className="bg-white/5 p-4 rounded-full">
                                            <Camera size={32} className="text-gray-400" />
                                        </div>
                                        <div>
                                            <p className="text-lg font-medium text-white">Upload Plant Photo</p>
                                            <p className="text-gray-500 text-sm mt-1">Drag and drop or click to browse</p>
                                        </div>
                                    </label>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    <div className="relative rounded-xl overflow-hidden max-h-[300px] inline-block border border-white/10">
                                        <img src={previewUrl!} alt="Preview" className="max-w-full object-contain" />
                                        <button
                                            onClick={clearImage}
                                            className="absolute top-2 right-2 bg-black/60 p-2 rounded-full hover:bg-black/80 transition-colors"
                                        >
                                            <X size={16} className="text-white" />
                                        </button>
                                    </div>

                                    {!result && (
                                        <button
                                            onClick={handleAnalyze}
                                            disabled={analyzing}
                                            className="w-full bg-primary hover:bg-green-500 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
                                        >
                                            {analyzing ? <Loader2 className="animate-spin" /> : <><AlertTriangle size={20} /> Analyze Disease</>}
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>

                        {result && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-surface/80 backdrop-blur-xl border border-white/10 p-6 rounded-2xl border-l-4 border-l-primary"
                            >
                                <div className="flex items-start gap-4">
                                    <div className={`p-3 rounded-full ${result.diagnosis.toLowerCase().includes('healthy') ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                                        {result.diagnosis.toLowerCase().includes('healthy') ? <CheckCircle size={24} /> : <AlertTriangle size={24} />}
                                    </div>
                                    <div className="flex-1 space-y-4">
                                        <div>
                                            <h3 className="text-xl font-bold text-white mb-1">{result.diagnosis}</h3>
                                            <p className="text-sm text-gray-400">Confidence: {(result.confidence * 100).toFixed(1)}%</p>
                                        </div>

                                        <div className="bg-white/5 p-4 rounded-xl space-y-2">
                                            <h4 className="font-medium text-blue-300">Treatment Plan</h4>
                                            <p className="text-gray-300 text-sm">{result.treatment}</p>
                                        </div>

                                        <div className="bg-white/5 p-4 rounded-xl space-y-2">
                                            <h4 className="font-medium text-green-300">Prevention</h4>
                                            <p className="text-gray-300 text-sm">{result.prevention}</p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </motion.div>
                )}
            </div>
        </div>
    );
}
