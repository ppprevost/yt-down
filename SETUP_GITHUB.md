# Configuration GitHub pour les Releases Automatiques

## Étape 1 : Initialiser Git

```bash
cd /Users/pierre-philippeprevost/youtube-down
git init
git add .
git commit -m "Initial commit - Music Downloader"
```

## Étape 2 : Créer un dépôt GitHub

1. Allez sur https://github.com/new
2. Créez un nouveau dépôt (par exemple : `music-downloader`)
3. **Ne pas** initialiser avec README, .gitignore ou license (le projet en a déjà)
4. Cliquez sur "Create repository"

## Étape 3 : Pousser le code

```bash
# Remplacez YOUR_USERNAME par votre nom d'utilisateur GitHub
git remote add origin https://github.com/YOUR_USERNAME/music-downloader.git
git branch -M main
git push -u origin main
```

## Étape 4 : Créer votre première release

```bash
# Créer un tag pour la version 1.0.0
git tag v1.0.0
git push origin v1.0.0
```

## Étape 5 : Suivre la compilation

1. Allez sur votre dépôt GitHub
2. Cliquez sur l'onglet "Actions"
3. Vous verrez le workflow "Release" en cours d'exécution
4. Attendez ~10-15 minutes

## Étape 6 : Télécharger les binaires

1. Allez sur l'onglet "Releases"
2. Cliquez sur la release "Music Downloader v1.0.0"
3. Téléchargez les fichiers dont vous avez besoin :
   - **Windows** : `music-downloader_1.0.0_x64.msi`
   - **macOS Intel** : `Music Downloader.app.tar.gz`
   - **macOS M1/M2** : `Music Downloader_aarch64.app.tar.gz`
   - **Linux** : `music-downloader_1.0.0_amd64.AppImage`

## 🎉 C'est terminé !

Les fichiers compilés sont maintenant disponibles sur GitHub et peuvent être téléchargés par n'importe qui !

## Pour les futures releases

Quand vous voulez créer une nouvelle version :

```bash
# Faire vos modifications
git add .
git commit -m "Description des changements"
git push

# Créer une nouvelle release
git tag v1.0.1
git push origin v1.0.1
```

GitHub Actions s'occupera automatiquement de compiler pour toutes les plateformes !

## Notes importantes

- Les tags doivent commencer par `v` (exemple : v1.0.0, v1.2.3)
- Chaque tag déclenchera une nouvelle compilation
- Les anciennes releases restent disponibles sur GitHub
- Vous pouvez supprimer un tag si nécessaire : `git tag -d v1.0.0 && git push origin :refs/tags/v1.0.0`
