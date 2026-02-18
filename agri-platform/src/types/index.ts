export interface UserProfile {
    id: string;
    email: string;
    full_name?: string;
    avatar_url?: string;
    role?: 'farmer' | 'buyer' | 'admin';
}

export interface CropPlan {
    id: string;
    user_id: string;
    crop_name: string;
    location: string;
    soil_type: string;
    suitability_score: number;
    created_at: string;
}
