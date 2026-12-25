// ============================================
// CONFIGURATION SUPABASE
// ============================================
// 1. https://supabase.com → votre projet → Settings → API
// 2. Copiez "Project URL" et "anon public key" ici
// ============================================

const SUPABASE_URL = "https://VOTRE_PROJET.supabase.co";
const SUPABASE_ANON_KEY = "VOTRE_CLE_ANON_PUBLIQUE";

const sb = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Paramètres du programme de fidélité
const LOYALTY_CONFIG = {
    totalVisits: 10,      // Visites pour la récompense
    rewardAmount: 20,     // Montant (€)
    currency: "€"
};
