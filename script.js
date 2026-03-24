
// ============================================================
// Configuration API REST - L'Argus
// ============================================================
// Le token est injecté par le serveur Python depuis la variable d'environnement
// Voir server.py pour les détails d'injection

const CONFIG = window.API_CONFIG || {
    API_BASE_URL: 'https://api.largus.fr',
    API_TOKEN: '',
};

// Validation du token au démarrage
if (!CONFIG.API_TOKEN) {
    console.error('❌ Erreur : API_TOKEN non configuré.');
    console.error('Démarrez le serveur avec : export API_TOKEN="votre-token" && python server.py');
    document.body.innerHTML = '<p style="color: red; padding: 20px;"><strong>Erreur de configuration</strong><br>Token API non défini. Consultez la console pour plus d\'informations.</p>';
}

// ============================================================
// Fonctions API REST
// ============================================================

/**
 * Recherche un véhicule par sa plaque d'immatriculation
 * @async
 */
async function rechercher() {
    const plaque = document.getElementById('plaqueInput').value.trim();

    if (!plaque) {
        afficherResultats(['Veuillez entrer une plaque d\'immatriculation.']);
        return;
    }

    console.log(`🔍 Recherche véhicule : ${plaque}`);

    try {
        const matchingData = await obtenirCandidats(plaque);
        const idsCandidats = extraireIdsCandidats(matchingData);

        if (idsCandidats.length === 0) {
            console.warn('⚠️  Aucun candidat trouvé pour cette plaque');
            afficherResultats([]);
            return;
        }

        console.log(`✅ ${idsCandidats.length} candidat(s) trouvé(s)`);

        // Attendre que L'Argus prépare les candidats
        await new Promise(resolve => setTimeout(resolve, 1500));

        const versionIds = await obtenirVersionsIds(idsCandidats);
        afficherResultats(versionIds);
    } catch (error) {
        console.error('❌ Erreur lors de la recherche :', error);
        const message = error.message || 'Erreur inconnue';
        afficherResultats([`Erreur : ${message}`]);
    }
}

/**
 * Extrait les IDs des candidats depuis la réponse API
 * @param {Object} matchingsData - Réponse de l'API de matching
 * @returns {Array} Liste des IDs de candidats
 */
function extraireIdsCandidats(matchingsData) {
    // Cas simple : un seul résultat (objet)
    if (matchingsData.data && typeof matchingsData.data === 'object' && !Array.isArray(matchingsData.data)) {
        return [matchingsData.data.id];
    }
    
    // Cas multiple : plusieurs résultats (tableau)
    if (Array.isArray(matchingsData.data)) {
        return matchingsData.data.map(matching => matching.id);
    }
    
    return [];
}

/**
 * Récupère les IDs de versions pour une liste de candidats
 * @async
 * @param {Array} idsCandidats - IDs des candidats
 * @returns {Promise<Array>} Tableau des IDs de versions
 */
async function obtenirVersionsIds(idsCandidats) {
    const versionIds = [];

    for (const candidatId of idsCandidats) {
        try {
            const candidatVersionsData = await obtenirVersionsCandidat(candidatId);

            if (candidatVersionsData?.data) {
                for (const candidatVersion of candidatVersionsData.data) {
                    const versionId = candidatVersion.attributes?.['version-id'];
                    if (versionId) {
                        versionIds.push(versionId);
                    }
                }
            }
        } catch (error) {
            console.error(`Erreur pour le candidat ${candidatId}:`, error);
        }
    }

    return versionIds;
}

/**
 * Récupère les versions d'un candidat via l'API REST
 * POST /checkout/3.0/matchings/{id}/candidates
 * @async
 * @param {string} candidatId - ID du candidat
 * @returns {Promise<Object>} Données des versions
 */
async function obtenirVersionsCandidat(candidatId) {
    const url = `${CONFIG.API_BASE_URL}/checkout/3.0/matchings/${candidatId}/candidates`;
    
    const response = await fetch(url, {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${CONFIG.API_TOKEN}`,
            'Accept': 'application/vnd.api+json',
            'Content-Type': 'application/vnd.api+json',
        },
    });

    if (!response.ok) {
        const error = new Error(`HTTP ${response.status} - ${response.statusText}`);
        error.status = response.status;
        throw error;
    }

    return await response.json();
}

/**
 * Recherche un véhicule par sa plaque d'immatriculation via l'API REST
 * POST /checkout/3.0/matchings
 * @async
 * @param {string} plaque - Numéro d'immatriculation du véhicule
 * @returns {Promise<Object>} Résultats du matching
 */
async function obtenirCandidats(plaque) {
    const url = `${CONFIG.API_BASE_URL}/checkout/3.0/matchings`;
    
    const payload = {
        data: {
            type: 'matchings',
            attributes: {
                offer: 'identification-by-registration',
                registration: plaque,
            },
        },
    };

    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${CONFIG.API_TOKEN}`,
            'Content-Type': 'application/vnd.api+json',
        },
        body: JSON.stringify(payload),
    });

    if (!response.ok) {
        const error = new Error(`HTTP ${response.status} - ${response.statusText}`);
        error.status = response.status;
        throw error;
    }

    return await response.json();
}

/**
 * Récupère les informations détaillées d'une version via l'API REST
 * GET /specs/2.0/versions/{versionId}
 * @async
 * @param {string} versionId - ID de la version
 * @returns {Promise<Object>} Informations enrichies de la version
 */
async function obtenirInfosVersion(versionId) {
    const includes = ['phase', 'generation', 'submodel', 'model', 'make', 'periods'].join(',');
    const url = `${CONFIG.API_BASE_URL}/specs/2.0/versions/${versionId}?include=${includes}`;
    
    const response = await fetch(url, {
        headers: {
            'Authorization': `Bearer ${CONFIG.API_TOKEN}`,
            'Accept': 'application/vnd.api+json',
        },
    });

    if (!response.ok) {
        const error = new Error(`HTTP ${response.status} - ${response.statusText}`);
        error.status = response.status;
        throw error;
    }

    const fullData = await response.json();

    if (!fullData.data?.attributes) {
        return null;
    }

    const version = fullData.data.attributes;
    const included = fullData.included || [];

    // Helper pour trouver les données incluses
    const findIncluded = (type, id) => included.find(item => item.type === type && item.id === id);

    // Extraire les IDs des relations
    const relationships = fullData.data.relationships || {};
    const makeId = relationships.make?.data?.id;
    const modelId = relationships.model?.data?.id;
    const generationId = relationships.generation?.data?.id;
    const phaseId = relationships.phase?.data?.id;
    const submodelId = relationships.submodel?.data?.id;

    // Enrichir les données avec les relations
    return {
        ...version,
        makeName: findIncluded('makes', makeId)?.attributes?.name || 'N/A',
        modelName: findIncluded('models', modelId)?.attributes?.name || 'N/A',
        generationName: findIncluded('generations', generationId)?.attributes?.name || 'N/A',
        phaseName: findIncluded('phases', phaseId)?.attributes?.name || 'N/A',
        submodelName: findIncluded('submodels', submodelId)?.attributes?.name || 'N/A',
    };
}

/**
 * Affiche les résultats sous forme de list déroulante de versions
 * @async
 * @param {Array} resultats - Liste des IDs de versions
 */
async function afficherResultats(resultats) {
    const resultatsDiv = document.getElementById('resultats');
    const select = document.getElementById('versionsDropdown') || creerListeDeroulante();

    resultatsDiv.innerHTML = '';

    if (!resultats || resultats.length === 0) {
        resultatsDiv.innerHTML = '<p class="info-message">Aucune version trouvée.</p>';
        return;
    }

    // Charger et ajouter chaque version à la liste déroulante
    for (const versionId of resultats) {
        try {
            const infosVersion = await obtenirInfosVersion(versionId);

            if (infosVersion?.name) {
                const option = document.createElement('option');
                option.value = versionId;
                option.text = infosVersion['full-nicename'] || infosVersion.name || 'N/A';
                select.appendChild(option);
            }
        } catch (error) {
            console.error(`❌ Erreur pour la version ${versionId}:`, error);
        }
    }

    if (select.options.length <= 1) {
        resultatsDiv.innerHTML = '<p class="info-message">Aucune version valide trouvée.</p>';
        return;
    }

    resultatsDiv.appendChild(select);

    // Gestionnaire d'événement pour affichage des détails
    select.addEventListener('change', async function() {
        if (this.value) {
            await afficherInfosVersion(this.value);
        } else {
            document.getElementById('infosVersionDiv').innerHTML = '';
        }
    });
}
/**
 * Affiche les détails complets d'une version
 * @async
 * @param {string} versionId - ID de la version
 */
async function afficherInfosVersion(versionId) {
    const infosVersionDiv = document.getElementById('infosVersionDiv');
    infosVersionDiv.innerHTML = '<p class="loading">Chargement...</p>';

    try {
        const infosVersion = await obtenirInfosVersion(versionId);

        if (!infosVersion?.name) {
            infosVersionDiv.innerHTML = '<p class="error-message">Aucune information disponible pour cette version.</p>';
            return;
        }

        console.log(`📋 Informations version ${versionId}:`, infosVersion);

        const table = document.createElement('table');
        table.className = 'infos-table';
        const tbody = document.createElement('tbody');

        // Ajouter les informations dans le tableau
        const infos = [
            ['Nom complet', infosVersion['full-nicename']],
            ['Nom', infosVersion.name],
            ['Année', infosVersion.year],
            ['Marque', infosVersion.makeName],
            ['Modèle', infosVersion.modelName],
            ['Génération', infosVersion.generationName],
            ['Phase', infosVersion.phaseName],
            ['Sous-modèle', infosVersion.submodelName],
            ['Portes', infosVersion['number-of-doors']],
            ['Places', infosVersion['number-of-places']],
            ['Trim Level', infosVersion['trim-level']],
        ];

        infos.forEach(([label, value]) => {
            tbody.appendChild(creerLigneTableau(label, value || 'N/A'));
        });

        table.appendChild(tbody);
        infosVersionDiv.innerHTML = '';
        infosVersionDiv.appendChild(table);
    } catch (error) {
        console.error(`❌ Erreur pour la version ${versionId}:`, error);
        infosVersionDiv.innerHTML = '<p class="error-message">Erreur lors du chargement des informations.</p>';
    }
}

/**
 * Crée une ligne de tableau avec label et valeur
 * @param {string} label - Label de la ligne
 * @param {string} valeur - Valeur à afficher
 * @returns {HTMLTableRowElement} Ligne de tableau
 */
function creerLigneTableau(label, valeur) {
    const tr = document.createElement('tr');
    
    const tdLabel = document.createElement('td');
    tdLabel.className = 'label-cell';
    tdLabel.textContent = label;
    
    const tdValeur = document.createElement('td');
    tdValeur.className = 'value-cell';
    tdValeur.textContent = valeur;

    tr.appendChild(tdLabel);
    tr.appendChild(tdValeur);

    return tr;
}

/**
 * Crée une liste déroulante pour la sélection de version
 * @returns {HTMLSelectElement} Élément select
 */
function creerListeDeroulante() {
    const select = document.createElement('select');
    select.id = 'versionsDropdown';
    select.className = 'versions-dropdown';

    const defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.text = '📌 Sélectionnez une version...';
    select.appendChild(defaultOption);

    return select;
}

// ============================================================
// Initialisation
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    const boutonRecherche = document.getElementById('boutonRecherche');
    const plaqueInput = document.getElementById('plaqueInput');

    // Attachez la fonction de recherche au bouton
    boutonRecherche.addEventListener('click', rechercher);

    // Permettre d'appuyer sur Entrée pour lancer la recherche
    plaqueInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            rechercher();
        }
    });

    console.log('✅ ApplicationArgusTest initialisée');
});
