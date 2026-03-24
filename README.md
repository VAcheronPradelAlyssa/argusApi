# ArgusTest - Récupérateur d'Informations Véhicules

## Description

Application web développée lors d'une alternance en JavaScript pour récupérer les informations détaillées des véhicules.

L'application permet aux commissaires-priseurs de consulter rapidement les spécifications complètes d'un véhicule en entrant simplement son numéro d'immatriculation, facilitant ainsi l'évaluation et la vente aux enchères même lorsque toutes les informations du véhicule ne sont pas disponibles.

## Fonctionnalités

- 🔍 Recherche par plaque d'immatriculation
- 📋 Affichage détaillé des informations véhicule :
  - Marque, modèle, génération, phase
  - Sous-modèle et trim level
  - Année de fabrication
  - Nombre de portes et places
- 📊 Interface simple et intuitive
- ⚡ Intégration API REST L'Argus

## Architecture

### Technologie
- **Frontend** : HTML5, CSS3, JavaScript vanilla
- **Backend** : Python (serveur web)
- **API Externe** : L'Argus (API REST JSON)

### API REST L'Argus
L'application communique avec l'API REST de L'Argus pour :
- `POST /checkout/3.0/matchings` - Rechercher un véhicule par plaque
- `GET /checkout/3.0/matchings/{id}/candidates` - Récupérer les candidats
- `GET /specs/2.0/versions/{versionId}` - Obtenir les spécifications détaillées

Authentification via **JWT Bearer Token**

## Utilisation

### Configuration de l'API Token

Avant d'utiliser l'application, vous devez configurer votre token API L'Argus :

**Option 1 - Variable d'environnement (recommandé)**
```bash
export API_TOKEN='votre-token-jwt-ici'
python server.py
```

**Option 2 - LocalStorage (développement)**
Ouvrir la console navigateur et exécuter :
```javascript
localStorage.setItem('argus_api_token', 'votre-token-jwt-ici');
```

### Lancer l'application

1. Serveur Python
```bash
python server.py
```

2. Accéder à http://localhost:8000 (ou le port configuré)

3. Entrez le numéro d'immatriculation d'un véhicule
4. Sélectionnez la version du véhicule dans la liste déroulante
5. Consultez les informations détaillées affichées
