const API_BASE_URL = 'https://api.largus.fr';
const API_TOKEN = 'eyJhbGciOiJIUzUxMiJ9.eyJpc3MiOiJvYXV0aC5sYXJndXMuZnIiLCJzdWIiOiI3OTAtTUVSQ0lFUl9BVVRPTU9CSUxFUyIsImF1ZCI6ImFwaS5sYXJndXMuZnIiLCJpYXQiOjE3MDEwNzM1NzgsImp0aSI6IjUyNDVlOGVkLTgyMWQtNGY5NS05ZTgzLTFjYjBlMGRkMjI1YyIsImV4cCI6MTcwMTA4MDc3OCwiY3R4Ijp7InNjcCI6WyJTcGVjczo6VjI6OkNhdGVnb3J5UmVzb3VyY2UiLCJTcGVjczo6VjI6Ok1ha2VSZXNvdXJjZSIsIlNwZWNzOjpWMjo6TW9kZWxSZXNvdXJjZSIsIlNwZWNzOjpWMjo6U3VibW9kZWxSZXNvdXJjZSIsIlNwZWNzOjpWMjo6R2VuZXJhdGlvblJlc291cmNlIiwiU3BlY3M6OlYyOjpQaGFzZVJlc291cmNlIiwiU3BlY3M6OlYyOjpWZXJzaW9uUmVzb3VyY2UiLCJTcGVjczo6VjI6OlBlcmlvZFJlc291cmNlIiwiU3BlY3M6OlYyOjpGZWF0dXJlQ2F0ZWdvcnlSZXNvdXJjZSIsIlNwZWNzOjpWMjo6RmVhdHVyZVJlc291cmNlIiwiU3BlY3M6OlYyOjpFcXVpcG1lbnRSZXNvdXJjZSIsIlNwZWNzOjpWMjo6UGFja1Jlc291cmNlIiwiU3BlY3M6OlYyOjpCYXR0ZXJ5UmVzb3VyY2UiLCJTcGVjczo6VjI6OkJvb3RSZXNvdXJjZSIsIlNwZWNzOjpWMjo6Q29uc3VtcHRpb25SZXNvdXJjZSIsIlNwZWNzOjpWMjo6RGltZW5zaW9uUmVzb3VyY2UiLCJTcGVjczo6VjI6OkVuZXJneVJlc291cmNlIiwiU3BlY3M6OlYyOjpFbmdpbmVSZXNvdXJjZSIsIlNwZWNzOjpWMjo6RnVlbENlbGxSZXNvdXJjZSIsIlNwZWNzOjpWMjo6R2VhcmJveFJlc291cmNlIiwiU3BlY3M6OlYyOjpQZXJmb3JtYW5jZVJlc291cmNlIiwiU3BlY3M6OlYyOjpQbGF0Zm9ybVJlc291cmNlIiwiU3BlY3M6OlYyOjpUYW5rUmVzb3VyY2UiLCJTcGVjczo6VjI6OlRyYW5zbWlzc2lvblJlc291cmNlIiwiU3BlY3M6OlYyOjpUeXJlUmVzb3VyY2UiLCJTcGVjczo6VjI6OldhcnJhbnR5UmVzb3VyY2UiLCJTcGVjczo6VjI6OldlaWdodFJlc291cmNlIiwiQ2hlY2tvdXQ6OlYzOjpCYXRjaFJlc291cmNlIiwiQ2hlY2tvdXQ6OlYzOjpWYWxvcml6YXRpb25SZXNvdXJjZSIsIkNoZWNrb3V0OjpWMzo6TWF0Y2hpbmdSZXNvdXJjZSIsIkNoZWNrb3V0OjpWMzo6VmFsdWVSZXNvdXJjZSIsIkNoZWNrb3V0OjpWMzo6T3JkZXJSZXNvdXJjZSIsIkNoZWNrb3V0OjpWMzo6QmlsbGluZ1Jlc291cmNlIiwiQ2hlY2tvdXQ6OlYzOjpDbGllbnRSZXNvdXJjZSJdLCJpbnMiOiIiLCJ1c2VyIjp7InVzZXJuYW1lIjoiZXF1ZXN0ZXIiLCJ0eXBlIjoicHJvIiwiQUNMIjp7InZhbHVlcyI6W3siYXZhaWxhYmxlLWNyZWRpdHMiOm51bGwsInR5cGUiOiJleHRlbmRlZC1tYXJrZXQtdmFsdWVzIiwiaXMtY2FyZC1jb250cmFjdCI6MH0seyJhdmFpbGFibGUtY3JlZGl0cyI6bnVsbCwidHlwZSI6InBhc3QtbWFya2V0LXZhbHVlcyIsImlzLWNhcmQtY29udHJhY3QiOjB9LHsiYXZhaWxhYmxlLWNyZWRpdHMiOm51bGwsInR5cGUiOiJwcmV2YXItdmFsdWVzIiwiaXMtY2FyZC1jb250cmFjdCI6MH0seyJhdmFpbGFibGUtY3JlZGl0cyI6bnVsbCwidHlwZSI6ImlkZW50aWZpY2F0aW9uLWJ5LXJlZ2lzdHJhdGlvbiIsImlzLWNhcmQtY29udHJhY3QiOjB9XX0sImlkIjoiMTQxNzI0NzYiLCJlbWFpbCI6ImVyaWMucXVlc3RlckBpc2F0ZWNoLmZyIn19fQ.p4p1uJfbFYcVFKbddthrpF9UuWxor93WCFpJGOQD7BmGDktwWPzlrFpgm8TleyskKYTxAFpjyKL3jILCJRg-oA';  // Remplacez cela par votre propre jeton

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

                const versionIds = await obtenirVersionsIds(idsCandidats);
                console.log('IDs des versions trouvées :', versionIds);

                afficherResultats(versionIds);
            } else {
                console.log('Aucun candidat trouvé.');
                afficherResultats([]);
            }
        } catch (error) {
            console.error('Erreur lors de la recherche :', error);
            afficherResultats(["Erreur lors de la recherche."]);
        }
    } else {
        console.log('Veuillez entrer une plaque d\'immatriculation.');
        afficherResultats(["Veuillez entrer une plaque d'immatriculation."]);
    }
}

function extraireIdsCandidats(matchingsData) {
    return matchingsData.data.map(matching => matching.id);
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
    const response = await fetch(`${API_BASE_URL}/checkout/3.0/matchings/${candidatId}/candidates`, {
        headers: {
            'Authorization': `Bearer ${API_TOKEN}`,
        },
    });

    return await response.json();
}

async function obtenirCandidats(plaque) {
    const response = await fetch(`${API_BASE_URL}/checkout/3.0/matchings?offer=identification-by-registration&registration=${plaque}`, {
        headers: {
            'Authorization': `Bearer ${API_TOKEN}`,
            'Content-Type': 'application/vand.api+json',
            'Cache-Control': 'no-cache', // Ajouter cet en-tête pour éviter la mise en cache
        },
    });
    

    return await response.json();
}

async function obtenirInfosVersion(versionId) {
    const response = await fetch(`${API_BASE_URL}/specs/2.0/versions/${versionId}?include=phase,generation,submodel,model,make,periods`, {
        headers: {
            'Authorization': `Bearer ${API_TOKEN}`,
        },
    });

    const versionData = await response.json();

    if (versionData.data && versionData.data.attributes) {
        return versionData.data.attributes;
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
            tbody.appendChild(creerLigneTableau('Marque', infosVersion.make ? infosVersion.make.name : 'N/A'));
            tbody.appendChild(creerLigneTableau('Modèle', infosVersion.model ? infosVersion.model.name : 'N/A'));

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
