import React, { useState, useEffect } from 'react';
import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Plus, Loader2, Tag, X } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { supabase, isDemoMode } from '../services/api';

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

// Check if Google Maps API key is valid (not empty, not placeholder)
const hasGoogleMaps = !!GOOGLE_MAPS_API_KEY && !GOOGLE_MAPS_API_KEY.startsWith('YOUR_');

// Mock listings for demo mode
const DEMO_LISTINGS = [
    {
        id: 'demo-listing-1',
        crop_type: 'Organic Wheat',
        quantity: '200 kg',
        price: 35,
        description: 'Premium quality wheat, harvested fresh. Organic certified. Great for making chapati and bread flour.',
        location_lat: 28.6139,
        location_lng: 77.2090,
        created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
        id: 'demo-listing-2',
        crop_type: 'Basmati Rice',
        quantity: '500 kg',
        price: 80,
        description: 'Long grain basmati rice from Punjab. Aged for 12 months for perfect aroma and taste.',
        location_lat: 28.7041,
        location_lng: 77.1025,
        created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
        id: 'demo-listing-3',
        crop_type: 'Fresh Tomatoes',
        quantity: '50 kg',
        price: 25,
        description: 'Vine-ripened tomatoes. No pesticides used. Perfect for cooking and salads.',
        location_lat: 28.5355,
        location_lng: 77.3910,
        created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
        id: 'demo-listing-4',
        crop_type: 'Mustard Seeds',
        quantity: '100 kg',
        price: 60,
        description: 'High-quality yellow mustard seeds for oil extraction or cooking. Freshly harvested.',
        location_lat: 28.4089,
        location_lng: 77.3178,
        created_at: new Date().toISOString(),
    },
];

export default function Sell() {
    const { user } = useAuth();
    const [view, setView] = useState<'map' | 'list'>(hasGoogleMaps ? 'map' : 'list');
    const [showAddModal, setShowAddModal] = useState(false);
    const [listings, setListings] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    // Form State
    const [newItem, setNewItem] = useState({
        crop_type: '',
        quantity: '',
        price: '',
        description: '',
        location_lat: 28.6139,
        location_lng: 77.2090
    });

    useEffect(() => {
        fetchListings();
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(position => {
                setNewItem(prev => ({
                    ...prev,
                    location_lat: position.coords.latitude,
                    location_lng: position.coords.longitude
                }));
            });
        }
    }, []);

    const fetchListings = async () => {
        // ---------- DEMO MODE ----------
        if (isDemoMode) {
            setListings(DEMO_LISTINGS);
            setLoading(false);
            return;
        }

        // ---------- REAL MODE ----------
        try {
            const { data, error } = await supabase
                .from('listings')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setListings(data || []);
        } catch (error) {
            console.error('Error fetching listings:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateListing = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            // ---------- DEMO MODE ----------
            if (isDemoMode) {
                const newListing = {
                    id: 'demo-' + Date.now(),
                    user_id: user?.id,
                    ...newItem,
                    price: parseFloat(newItem.price),
                    created_at: new Date().toISOString()
                };
                setListings(prev => [newListing, ...prev]);
                setShowAddModal(false);
                setNewItem(prev => ({ ...prev, crop_type: '', quantity: '', price: '', description: '' }));
                setLoading(false);
                return;
            }

            // ---------- REAL MODE ----------
            const { error } = await supabase.from('listings').insert({
                user_id: user?.id,
                ...newItem,
                price: parseFloat(newItem.price),
                created_at: new Date().toISOString()
            });

            if (error) throw error;
            setShowAddModal(false);
            fetchListings();
            setNewItem(prev => ({ ...prev, crop_type: '', quantity: '', price: '', description: '' }));
        } catch (error: any) {
            alert('Error creating listing: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="h-[calc(100vh-100px)] flex flex-col relative">
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-2xl font-bold text-white">Marketplace</h1>
                <div className="flex gap-2">
                    <button
                        onClick={() => setView('map')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${view === 'map' ? 'bg-primary text-white' : 'bg-white/5 text-gray-400 hover:text-white'}`}
                    >
                        Map View
                    </button>
                    <button
                        onClick={() => setView('list')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${view === 'list' ? 'bg-primary text-white' : 'bg-white/5 text-gray-400 hover:text-white'}`}
                    >
                        List View
                    </button>
                    <button
                        onClick={() => setShowAddModal(true)}
                        className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2"
                    >
                        <Plus size={16} /> Sell Produce
                    </button>
                </div>
            </div>

            <div className="flex-1 bg-surface/50 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden relative">
                {view === 'map' ? (
                    hasGoogleMaps ? (
                        <APIProvider apiKey={GOOGLE_MAPS_API_KEY}>
                            <Map
                                defaultCenter={{ lat: 28.6139, lng: 77.2090 }}
                                defaultZoom={10}
                                mapId="DEMO_MAP_ID"
                                className="w-full h-full"
                                disableDefaultUI={true}
                            >
                                {listings.map(item => (
                                    <AdvancedMarker
                                        key={item.id}
                                        position={{ lat: item.location_lat, lng: item.location_lng }}
                                        title={item.crop_type}
                                    >
                                        <Pin background={'#10B981'} borderColor={'#065f46'} glyphColor={'white'} />
                                    </AdvancedMarker>
                                ))}
                            </Map>
                        </APIProvider>
                    ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 p-8 text-center">
                            <MapPin size={48} className="mb-4 opacity-50" />
                            <p className="text-lg">Google Maps API Key missing.</p>
                            <p className="text-sm mt-1">Switch to List View to see marketplace listings.</p>
                            <button
                                onClick={() => setView('list')}
                                className="mt-4 bg-primary/20 text-primary px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary/30 transition-colors"
                            >
                                Switch to List View
                            </button>
                        </div>
                    )
                ) : (
                    <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-y-auto h-full">
                        {listings.length === 0 ? (
                            <div className="col-span-full text-center py-20 text-gray-400">
                                <Tag size={48} className="mx-auto mb-4 opacity-50" />
                                <p className="text-lg mb-2">No listings yet</p>
                                <p className="text-sm">Be the first to sell your produce!</p>
                            </div>
                        ) : (
                            listings.map(item => (
                                <div key={item.id} className="bg-background/80 border border-white/10 p-4 rounded-xl hover:border-primary/50 transition-colors">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-lg font-bold text-white">{item.crop_type}</h3>
                                        <span className="bg-primary/20 text-primary px-2 py-1 rounded text-xs font-bold">
                                            ₹{item.price}/unit
                                        </span>
                                    </div>
                                    <p className="text-gray-400 text-sm mb-3 line-clamp-2">{item.description || 'No description'}</p>
                                    <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
                                        <Tag size={12} /> {item.quantity} available
                                    </div>
                                    <button className="w-full bg-white/5 hover:bg-white/10 text-white py-2 rounded-lg text-sm font-medium transition-colors">
                                        Contact Seller
                                    </button>
                                </div>
                            ))
                        )}
                    </div>
                )}
            </div>

            {/* Add Listing Modal */}
            <AnimatePresence>
                {showAddModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowAddModal(false)}
                            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="relative bg-surface border border-white/10 w-full max-w-md rounded-2xl p-6 shadow-2xl"
                        >
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-bold text-white">Create New Listing</h2>
                                <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-white">
                                    <X size={20} />
                                </button>
                            </div>

                            <form onSubmit={handleCreateListing} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-1">Crop Type</label>
                                    <input
                                        required
                                        type="text"
                                        placeholder="e.g. Organic Wheat"
                                        className="w-full bg-background/50 border border-white/10 rounded-lg py-2 px-3 text-white focus:ring-2 focus:ring-primary outline-none"
                                        value={newItem.crop_type}
                                        onChange={e => setNewItem({ ...newItem, crop_type: e.target.value })}
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-1">Quantity</label>
                                        <input
                                            required
                                            type="text"
                                            placeholder="e.g. 100 kg"
                                            className="w-full bg-background/50 border border-white/10 rounded-lg py-2 px-3 text-white focus:ring-2 focus:ring-primary outline-none"
                                            value={newItem.quantity}
                                            onChange={e => setNewItem({ ...newItem, quantity: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-1">Price per unit</label>
                                        <input
                                            required
                                            type="number"
                                            placeholder="e.g. 50"
                                            className="w-full bg-background/50 border border-white/10 rounded-lg py-2 px-3 text-white focus:ring-2 focus:ring-primary outline-none"
                                            value={newItem.price}
                                            onChange={e => setNewItem({ ...newItem, price: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-1">Description</label>
                                    <textarea
                                        rows={3}
                                        className="w-full bg-background/50 border border-white/10 rounded-lg py-2 px-3 text-white focus:ring-2 focus:ring-primary outline-none resize-none"
                                        placeholder="Details about quality, harvest date, etc."
                                        value={newItem.description}
                                        onChange={e => setNewItem({ ...newItem, description: e.target.value })}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-primary hover:bg-green-500 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2 mt-2"
                                >
                                    {loading ? <Loader2 className="animate-spin" /> : 'Post Listing'}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
