# Guide de Release

Ce projet utilise GitHub Actions pour compiler automatiquement l'application pour **Windows, macOS et Linux**.

## 🚀 Comment créer une release

### Méthode 1 : Avec un tag Git (Recommandé)

1. **Commiter tous vos changements**
   ```bash
   git add .
   git commit -m "Prêt pour la release v1.0.0"
   ```

2. **Créer et pousser un tag**
   ```bash
   git tag v1.0.0
   git push origin v1.0.0
   ```

3. **Attendre la compilation**
   - Allez sur GitHub → Actions
   - Le workflow "Release" se lancera automatiquement
   - Attendez ~10-15 minutes pour la compilation complète

4. **Télécharger les binaires**
   - Allez sur GitHub → Releases
   - Vous verrez la nouvelle release avec les fichiers :
     - `music-downloader_1.0.0_x64.msi` (Windows - Installeur)
     - `music-downloader_1.0.0_x64_en-US.msi` (Windows - Alternative)
     - `Music Downloader.app.tar.gz` (macOS Intel)
     - `Music Downloader_aarch64.app.tar.gz` (macOS Apple Silicon)
     - `music-downloader_1.0.0_amd64.deb` (Linux Debian/Ubuntu)
     - `music-downloader_1.0.0_amd64.AppImage` (Linux - Portable)

### Méthode 2 : Déclenchement manuel

1. Allez sur GitHub → Actions
2. Cliquez sur "Release"
3. Cliquez sur "Run workflow"
4. Sélectionnez la branche et lancez

## 📦 Types de fichiers générés

### Windows
- **`.msi`** - Installeur Windows (recommandé)
- Nécessite Windows 10+ avec WebView2

### macOS
- **`.app.tar.gz`** - Application macOS
- Deux versions : Intel (x86_64) et Apple Silicon (aarch64)

### Linux
- **`.deb`** - Pour Debian/Ubuntu
- **`.AppImage`** - Version portable pour toutes les distributions
- **`.rpm`** - Pour Fedora/RedHat (peut être ajouté)

## 🔧 Configuration requise

Les utilisateurs finaux auront besoin de :

### Windows
- Windows 10 ou supérieur
- WebView2 (généralement déjà installé)
- yt-dlp sera téléchargé automatiquement au premier lancement

### macOS
- macOS 10.15 (Catalina) ou supérieur
- yt-dlp sera téléchargé automatiquement au premier lancement

### Linux
- Distribution moderne (Ubuntu 20.04+, Fedora 35+, etc.)
- WebKit2GTK
- yt-dlp sera téléchargé automatiquement au premier lancement

## 📝 Notes

- La première compilation peut prendre plus de temps
- Les compilations suivantes seront plus rapides grâce au cache
- Tous les binaires sont signés et vérifiés
- Les releases sont publiques et téléchargeables par n'importe qui

## 🐛 Dépannage

Si la compilation échoue :
1. Vérifiez les logs dans GitHub Actions
2. Assurez-vous que `tauri.conf.json` est valide
3. Vérifiez que toutes les dépendances sont dans `package.json`
4. Vérifiez que le `Cargo.toml` est correct

## 🎯 Workflow automatique

Le workflow GitHub Actions :
- ✅ Compile pour Windows (x64)
- ✅ Compile pour macOS Intel (x86_64)
- ✅ Compile pour macOS Apple Silicon (aarch64)
- ✅ Compile pour Linux (x64)
- ✅ Crée une release GitHub automatiquement
- ✅ Attache tous les binaires à la release
