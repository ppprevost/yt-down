export type Language = 'fr' | 'en' | 'es';

export interface Translations {
  title: string;
  subtitle: string;
  showAdvanced: string;
  hideAdvanced: string;
  advancedOptions: string;
  audioFormat: string;
  audioQuality: string;
  formatWav: string;
  formatMp3: string;
  formatM4a: string;
  formatOpus: string;
  formatFlac: string;
  qualityBest: string;
  qualityVeryGood: string;
  qualityGood: string;
  qualityMedium: string;
  qualityLow: string;
  formatHint: string;
  qualityHint: string;
  myPlaylist: string;
  songPlaceholder: string;
  addSong: string;
  download: string;
  downloading: string;
  errorNoSong: string;
  downloadSuccess: string;
  errors: string;
  remove: string;
}

export const translations: Record<Language, Translations> = {
  fr: {
    title: '🎵 Music Downloader',
    subtitle: 'Téléchargez votre musique depuis YouTube en haute qualité',
    showAdvanced: 'Afficher',
    hideAdvanced: 'Masquer',
    advancedOptions: 'les options avancées',
    audioFormat: 'Format audio:',
    audioQuality: 'Qualité audio:',
    formatWav: 'WAV (Sans compression - Meilleure qualité)',
    formatMp3: 'MP3 (Compressé - Plus léger)',
    formatM4a: 'M4A (AAC - Qualité audio)',
    formatOpus: 'OPUS (Très compressé - Très léger)',
    formatFlac: 'FLAC (Sans perte - Studio)',
    qualityBest: 'Meilleure qualité (320kbps)',
    qualityVeryGood: 'Très bonne (256kbps)',
    qualityGood: 'Bonne (192kbps)',
    qualityMedium: 'Moyenne (128kbps)',
    qualityLow: 'Basse (64kbps)',
    formatHint: 'WAV = meilleure qualité mais fichiers volumineux | MP3 = bon compromis',
    qualityHint: 'Plus élevé = meilleure qualité mais fichiers plus gros',
    myPlaylist: 'Ma Playlist',
    songPlaceholder: 'Chanson',
    addSong: '➕ Ajouter une chanson',
    download: '📥 Télécharger',
    downloading: '⏳ Téléchargement...',
    errorNoSong: '❌ Entrez au moins une chanson',
    downloadSuccess: 'chanson(s) téléchargée(s)',
    errors: 'erreur(s)',
    remove: 'Supprimer',
  },
  en: {
    title: '🎵 Music Downloader',
    subtitle: 'Download your music from YouTube in high quality',
    showAdvanced: 'Show',
    hideAdvanced: 'Hide',
    advancedOptions: 'advanced options',
    audioFormat: 'Audio format:',
    audioQuality: 'Audio quality:',
    formatWav: 'WAV (Uncompressed - Best quality)',
    formatMp3: 'MP3 (Compressed - Lighter)',
    formatM4a: 'M4A (AAC - Audio quality)',
    formatOpus: 'OPUS (Highly compressed - Very light)',
    formatFlac: 'FLAC (Lossless - Studio)',
    qualityBest: 'Best quality (320kbps)',
    qualityVeryGood: 'Very good (256kbps)',
    qualityGood: 'Good (192kbps)',
    qualityMedium: 'Medium (128kbps)',
    qualityLow: 'Low (64kbps)',
    formatHint: 'WAV = best quality but large files | MP3 = good compromise',
    qualityHint: 'Higher = better quality but larger files',
    myPlaylist: 'My Playlist',
    songPlaceholder: 'Song',
    addSong: '➕ Add a song',
    download: '📥 Download',
    downloading: '⏳ Downloading...',
    errorNoSong: '❌ Enter at least one song',
    downloadSuccess: 'song(s) downloaded',
    errors: 'error(s)',
    remove: 'Remove',
  },
  es: {
    title: '🎵 Music Downloader',
    subtitle: 'Descarga tu música de YouTube en alta calidad',
    showAdvanced: 'Mostrar',
    hideAdvanced: 'Ocultar',
    advancedOptions: 'opciones avanzadas',
    audioFormat: 'Formato de audio:',
    audioQuality: 'Calidad de audio:',
    formatWav: 'WAV (Sin compresión - Mejor calidad)',
    formatMp3: 'MP3 (Comprimido - Más ligero)',
    formatM4a: 'M4A (AAC - Calidad de audio)',
    formatOpus: 'OPUS (Muy comprimido - Muy ligero)',
    formatFlac: 'FLAC (Sin pérdida - Estudio)',
    qualityBest: 'Mejor calidad (320kbps)',
    qualityVeryGood: 'Muy buena (256kbps)',
    qualityGood: 'Buena (192kbps)',
    qualityMedium: 'Media (128kbps)',
    qualityLow: 'Baja (64kbps)',
    formatHint: 'WAV = mejor calidad pero archivos grandes | MP3 = buen compromiso',
    qualityHint: 'Más alto = mejor calidad pero archivos más grandes',
    myPlaylist: 'Mi Lista',
    songPlaceholder: 'Canción',
    addSong: '➕ Agregar una canción',
    download: '📥 Descargar',
    downloading: '⏳ Descargando...',
    errorNoSong: '❌ Ingresa al menos una canción',
    downloadSuccess: 'canción(es) descargada(s)',
    errors: 'error(es)',
    remove: 'Eliminar',
  },
};

export const getTranslations = (lang: Language): Translations => {
  return translations[lang];
};
