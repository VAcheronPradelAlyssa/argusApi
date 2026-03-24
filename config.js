// Configuration API - Charger depuis variables d'environnement ou fichier de config
const CONFIG = {
    API_BASE_URL: process.env.API_BASE_URL || 'https://api.largus.fr',
    API_TOKEN: process.env.API_TOKEN || '', // À définir via variable d'environnement
};

// Validation
if (!CONFIG.API_TOKEN) {
    console.error('Erreur : API_TOKEN non configuré. Veuillez définir la variable d\'environnement API_TOKEN');
}

export default CONFIG;
