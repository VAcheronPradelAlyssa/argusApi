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
- 📊 Interface moderne et responsive
- ⚡ Intégration API REST L'Argus

## Architecture

### Technologie
- **Frontend** : HTML5, CSS3, JavaScript vanilla
- **Backend** : Python 3 (serveur web)
- **API Externe** : L'Argus (API REST JSON)

### API REST L'Argus
L'application communique avec l'API REST de L'Argus pour :
- `POST /checkout/3.0/matchings` - Rechercher un véhicule par plaque
- `GET /checkout/3.0/matchings/{id}/candidates` - Récupérer les candidats
- `GET /specs/2.0/versions/{versionId}` - Obtenir les spécifications détaillées

Authentification via **JWT Bearer Token**

## Installation et Configuration

### Prérequis
- Python 3.7+
- Un compte auprès de L'Argus avec un token JWT valide

### Setup

1. **Cloner le repository**
```bash
git clone https://github.com/VacheronAlyssa/argustest.git
cd argustest
```

2. **Configurer le token API**
```bash
export API_TOKEN='votre-jwt-token-ici'
```

3. **Lancer le serveur**
```bash
python server.py
```

4. **Accéder à l'application**
```
http://localhost:8000
```

## Comment ça marche

### Architecture de sécurité
1. **Le token API n'est jamais exposé en dur dans le code**
2. **Le serveur Python charge le token depuis `API_TOKEN` env variable**
3. **Le serveur injecte le token dans `index.html` en tant que `window.API_CONFIG`**
4. **Les requêtes API utilisent ce token injecté de manière sécurisée**

### Utilisation
1. Entrez le numéro d'immatriculation (ex: AA-123-BB)
2. Cliquez sur "Rechercher" ou appuyez sur Entrée
3. Sélectionnez la version du véhicule dans la liste déroulante
4. Les informations complètes s'affichent automatiquement

## Gestion des tokens en développement

### Production (recommandé)
```bash
export API_TOKEN='votre-production-token' && python server.py
```

### Développement (alternatif)
Depuis la console navigateur :
```javascript
// Réinitialiser le token temporairement
window.API_CONFIG.API_TOKEN = 'votre-token-dev';
```

## Structure du projet

```
argustest/
├── index.html          # Interface HTML (configuration injectée à l'exécution)
├── script.js          # Logique JavaScript (JSDoc, gestion API, UI)
├── styles.css         # Styles CSS modernes et responsifs
├── server.py          # Serveur Python avec injection de config
├── .env.example       # Template de configuration
├── .gitignore         # Exclut les fichiers sensibles
└── README.md          # Documentation
```

## Code Quality

✅ **Documentation**
- JSDoc complet pour toutes les fonctions
- Commentaires explicatifs en français
- Logs structurés avec emojis

✅ **Sécurité**
- Token API jamais exposé en dur
- Variables d'environnement pour la configuration
- Gestion d'erreurs robuste

✅ **UX/UI**
- Design moderne avec gradient et animations
- Responsive sur mobile et desktop
- Messages d'erreur clairs
- Support de la touche Entrée

✅ **Maintenabilité**
- Code modulaire et lisible
- Noms de fonctions explicites
- Séparation des responsabilités

## Notes importantes

- Le token API expire après un certain temps - il faudra le renouveler auprès de L'Argus si necessaire
- L'immatriculation doit être au format français (AA-123-BB , aa123bb )
- Certaines plaques peuvent retourner plusieurs versions du même véhicule

## Support

Qui a un probleme ? Consultez :
1. La console du navigateur (F12) pour les logs détaillés (emojis helpful!)
2. Le terminal du serveur pour les erreurs backend
3. La variable `window.API_CONFIG` si le token n'est pas défini
