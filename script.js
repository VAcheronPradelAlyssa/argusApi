
// ============================================================
// Configuration API REST - L'Argus
// ============================================================
// À définir via variables d'environnement avant utilisation
const CONFIG = {
    API_BASE_URL: 'https://api.largus.fr',
    API_TOKEN: process.env.API_TOKEN || localStorage.getItem('argus_api_token') || '',
};

// Validation du token au démarrage
if (!CONFIG.API_TOKEN) {
    console.error('⚠️  Erreur : API_TOKEN non configuré.');
    console.error('Veuillez définir la variable d\'environnement API_TOKEN avant de lancer l\'application.');
}

// ============================================================
// Fonctions principales
// ============================================================

async function rechercher() {
    const plaque = document.getElementById('plaqueInput').value;

    if (plaque) {
        console.log(`Recherche pour la plaque d'immatriculation : ${plaque}`);

        try {
            const matchingData = await obtenirCandidats(plaque);
            console.log('Données de correspondance :', matchingData);

            const idsCandidats = extraireIdsCandidats(matchingData);

            if (idsCandidats.length > 0) {
                console.log('IDs des candidats trouvés :', idsCandidats);

                // Attendre que L'Argus prepare les candidates
                await new Promise(r => setTimeout(r, 2000));

                const versionIds = await obtenirVersionsIds(idsCandidats);
                console.log('IDs des versions trouvées :', versionIds);

                afficherResultats(versionIds);
            } else {
                console.log('Aucun candidat trouvé.');
                afficherResultats([]);
            }
        } catch (error) {
            console.error('Erreur lors de la recherche :', error);
            const message = error.message || 'Erreur inconnue';
            afficherResultats([`Erreur lors de la recherche: ${message}`]);
        }
    } else {
        console.log('Veuillez entrer une plaque d\'immatriculation.');
        afficherResultats(["Veuillez entrer une plaque d'immatriculation."]);
    }
}

function extraireIdsCandidats(matchingsData) {
    if (matchingsData.data && typeof matchingsData.data === 'object' && !Array.isArray(matchingsData.data)) {
        return [matchingsData.data.id];
    }
    if (Array.isArray(matchingsData.data)) {
        return matchingsData.data.map(matching => matching.id);
    }
    return [];
}

async function obtenirVersionsIds(idsCandidats) {
    const versionIds = [];

    for (const candidatId of idsCandidats) {
        const candidatVersionsData = await obtenirVersionsCandidat(candidatId);

        if (candidatVersionsData && candidatVersionsData.data) {
            for (const candidatVersion of candidatVersionsData.data) {
                const attributes = candidatVersion.attributes;
                if (attributes && 'version-id' in attributes) {
                    const versionId = attributes['version-id'];
                    versionIds.push(versionId);
                }
            }
        }
    }

    return versionIds;
}

async function obtenirVersionsCandidat(candidatId) {
    const response = await fetch(`${CONFIG.API_BASE_URL}/checkout/3.0/matchings/${candidatId}/candidates`, {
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

async function obtenirCandidats(plaque) {
    const payload = {
        data: {
            type: 'matchings',
            attributes: {
                offer: 'identification-by-registration',
                registration: plaque,
            },
        },
    };

    const response = await fetch(`${CONFIG.API_BASE_URL}/checkout/3.0/matchings`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${CONFIG.API_TOKEN}`,
            'Content-Type': 'application/vnd.api+json',
        },
        body: JSON.stringify(payload),
    });

    return await response.json();
}

async function obtenirInfosVersion(versionId) {
    const response = await fetch(`${CONFIG.API_BASE_URL}/specs/2.0/versions/${versionId}?include=phase,generation,submodel,model,make,periods`, {
        headers: {
            'Authorization': `Bearer ${CONFIG.API_TOKEN}`,
            'Accept': 'application/vnd.api+json',
        },
    });

    const fullData = await response.json();

    if (fullData.data && fullData.data.attributes) {
        const version = fullData.data.attributes;
        const included = fullData.included || [];

        // Helper pour trouver un objet dans included
        const findIncluded = (type, id) => {
            return included.find(item => item.type === type && item.id === id);
        };

        // Extraire les IDs des relations
        const makeId = fullData.data.relationships.make?.data?.id;
        const modelId = fullData.data.relationships.model?.data?.id;
        const generationId = fullData.data.relationships.generation?.data?.id;
        const phaseId = fullData.data.relationships.phase?.data?.id;
        const submodelId = fullData.data.relationships.submodel?.data?.id;

        // Chercher les données complètes dans included
        const makeData = makeId ? findIncluded('makes', makeId) : null;
        const modelData = modelId ? findIncluded('models', modelId) : null;
        const generationData = generationId ? findIncluded('generations', generationId) : null;
        const phaseData = phaseId ? findIncluded('phases', phaseId) : null;
        const submodelData = submodelId ? findIncluded('submodels', submodelId) : null;

        // Retourner objet enrichi
        return {
            ...version,
            makeName: makeData?.attributes?.name || 'N/A',
            modelName: modelData?.attributes?.name || 'N/A',
            generationName: generationData?.attributes?.name || 'N/A',
            phaseName: phaseData?.attributes?.name || 'N/A',
            submodelName: submodelData?.attributes?.name || 'N/A',
        };
    }

    return null;
}

async function afficherResultats(resultats) {
    const resultatsDiv = document.getElementById('resultats');
    const select = document.getElementById('versionsDropdown') || creerListeDeroulante();

    // Efface les anciens résultats
    resultatsDiv.innerHTML = "";

    // Ajoutez chaque version à la liste déroulante
    for (const versionId of resultats) {
        try {
            const infosVersion = await obtenirInfosVersion(versionId);

            if (infosVersion && infosVersion.name) {
                const option = document.createElement('option');
                option.value = versionId;
                option.text = infosVersion['full-nicename'] || 'N/A';
                select.appendChild(option);
            }
        } catch (error) {
            console.error(`Erreur lors du traitement de la version ID ${versionId} :`, error);
        }
    }

    // Ajoutez la liste déroulante à la page
    resultatsDiv.appendChild(select);

    // Ajoutez un gestionnaire d'événements pour le changement de sélection
    select.addEventListener('change', async function () {
        const selectedVersionId = select.value;
        if (selectedVersionId) {
            // Affichez les informations de la version sélectionnée
            await afficherInfosVersion(selectedVersionId);
        }
    });
}
async function afficherInfosVersion(versionId) {
    const resultatsDiv = document.getElementById('resultats');
    const infosVersionDiv = document.getElementById('infosVersionDiv');

    // Effacez les anciennes informations de version
    infosVersionDiv.innerHTML = "";

    try {
        const infosVersion = await obtenirInfosVersion(versionId);

        if (infosVersion && infosVersion.name) {
            console.log(`Version ID: ${versionId}, Informations de version :`, infosVersion);

            const table = document.createElement('table');
            const tbody = document.createElement('tbody');

            // Ajoutez les informations de version à la table
            tbody.appendChild(creerLigneTableau('Nom complet', infosVersion['full-nicename'] || 'N/A'));
            tbody.appendChild(creerLigneTableau('Nom', infosVersion.name));
            tbody.appendChild(creerLigneTableau('Année', infosVersion.year || 'N/A'));
            tbody.appendChild(creerLigneTableau('Marque', infosVersion.makeName));
            tbody.appendChild(creerLigneTableau('Modèle', infosVersion.modelName));
            tbody.appendChild(creerLigneTableau('Génération', infosVersion.generationName));
            tbody.appendChild(creerLigneTableau('Phase', infosVersion.phaseName));
            tbody.appendChild(creerLigneTableau('Sous-modèle', infosVersion.submodelName));

            // Ajoutez d'autres attributs que vous souhaitez afficher
            tbody.appendChild(creerLigneTableau('Portes', infosVersion['number-of-doors'] || 'N/A'));
            tbody.appendChild(creerLigneTableau('Places', infosVersion['number-of-places'] || 'N/A'));
            tbody.appendChild(creerLigneTableau('Trim Level', infosVersion['trim-level'] || 'N/A'));

            table.appendChild(tbody);
            infosVersionDiv.appendChild(table);
        } else {
            console.log(`Version ID: ${versionId}, Aucune information disponible`);

            const p = document.createElement('p');
            p.textContent = `Version ID: ${versionId}, Aucune information disponible`;
            infosVersionDiv.appendChild(p);
        }
    } catch (error) {
        console.error(`Erreur lors du traitement de la version ID ${versionId} :`, error);
    }
}

function creerLigneTableau(label, valeur) {
    const tr = document.createElement('tr');
    const tdLabel = document.createElement('td');
    const tdValeur = document.createElement('td');

    tdLabel.textContent = label;
    tdValeur.textContent = valeur;

    tr.appendChild(tdLabel);
    tr.appendChild(tdValeur);

    return tr;
}
function creerListeDeroulante() {
    const select = document.createElement('select');
    select.id = 'versionsDropdown';

    // Ajoutez une option vide par défaut
    const defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.text = 'Sélectionnez une version';
    select.appendChild(defaultOption);

    return select;
}

// ...

// Attache la fonction de recherche à un élément bouton dans votre HTML.
const boutonRecherche = document.getElementById('boutonRecherche');
boutonRecherche.addEventListener('click', rechercher);
