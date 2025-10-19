import { useState } from 'react';
import { invoke } from '@tauri-apps/api/core';
import './App.css';
import { Language, getTranslations } from './translations';

function App() {
  const [language, setLanguage] = useState<Language>('fr');
  const [downloading, setDownloading] = useState(false);
  const [status, setStatus] = useState('');
  const [songs, setSongs] = useState(['']);

  const [audioFormat, setAudioFormat] = useState('wav');
  const [audioQuality, setAudioQuality] = useState('0');
  const [showAdvanced, setShowAdvanced] = useState(false);

  const t = getTranslations(language);

  const audioFormats = [
    { value: 'wav', label: t.formatWav },
    { value: 'mp3', label: t.formatMp3 },
    { value: 'm4a', label: t.formatM4a },
    { value: 'opus', label: t.formatOpus },
    { value: 'flac', label: t.formatFlac }
  ];

  const qualityLevels = [
    { value: '0', label: t.qualityBest },
    { value: '1', label: t.qualityVeryGood },
    { value: '2', label: t.qualityGood },
    { value: '3', label: t.qualityMedium },
    { value: '4', label: t.qualityLow }
  ];

  const addSongInput = () => {
    setSongs([...songs, '']);
  };

  const removeSongInput = (index: number) => {
    const newSongs = songs.filter((_, i) => i !== index);
    setSongs(newSongs);
  };

  const updateSong = (index: number, value: string) => {
    const newSongs = [...songs];
    newSongs[index] = value;
    setSongs(newSongs);
  };

  const downloadSelected = async () => {
    const validSongs = songs.filter(song => song.trim() !== '');

    if (validSongs.length === 0) {
      setStatus(t.errorNoSong);
      return;
    }

    setDownloading(true);
    setStatus(`⏳ ${t.downloading}`);

    let completed = 0;
    let failed = 0;

    for (const song of validSongs) {
      try {
        const result = await invoke('download_song', {
          song,
          format: audioFormat,
          quality: audioQuality
        });
        completed++;
        setStatus(`⏳ ${completed}/${validSongs.length} - ${result}`);
      } catch (error) {
        failed++;
        setStatus(`❌ Error: ${error}`);
      }
    }

    setStatus(`✅ ${completed} ${t.downloadSuccess}${failed > 0 ? ` | ${failed} ${t.errors}` : ''}`);
    setDownloading(false);
  };

  return (
    <div className="flex justify-center items-center min-h-screen p-5">
      <div className="bg-white rounded-[20px] shadow-[0_20px_60px_rgba(0,0,0,0.3)] max-w-[700px] w-full p-10">
        {/* Header avec sélecteur de langue */}
        <div className="flex justify-between items-start mb-8 gap-5 flex-wrap">
          <div className="flex-1">
            <h1 className="text-center text-gray-800 text-4xl mb-2.5 font-bold">{t.title}</h1>
            <p className="text-center text-gray-600 text-sm">{t.subtitle}</p>
          </div>
          <div className="flex gap-2 shrink-0">
            <button
              className={`px-4 py-2 rounded-lg cursor-pointer text-sm font-bold transition-all duration-300 border-2 ${
                language === 'fr'
                  ? 'bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white border-[#667eea] shadow-[0_4px_12px_rgba(102,126,234,0.4)]'
                  : 'bg-gray-200 text-gray-800 border-transparent hover:bg-gray-300 hover:-translate-y-0.5'
              }`}
              onClick={() => setLanguage('fr')}
            >
              🇫🇷 FR
            </button>
            <button
              className={`px-4 py-2 rounded-lg cursor-pointer text-sm font-bold transition-all duration-300 border-2 ${
                language === 'en'
                  ? 'bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white border-[#667eea] shadow-[0_4px_12px_rgba(102,126,234,0.4)]'
                  : 'bg-gray-200 text-gray-800 border-transparent hover:bg-gray-300 hover:-translate-y-0.5'
              }`}
              onClick={() => setLanguage('en')}
            >
              🇬🇧 EN
            </button>
            <button
              className={`px-4 py-2 rounded-lg cursor-pointer text-sm font-bold transition-all duration-300 border-2 ${
                language === 'es'
                  ? 'bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white border-[#667eea] shadow-[0_4px_12px_rgba(102,126,234,0.4)]'
                  : 'bg-gray-200 text-gray-800 border-transparent hover:bg-gray-300 hover:-translate-y-0.5'
              }`}
              onClick={() => setLanguage('es')}
            >
              🇪🇸 ES
            </button>
          </div>
        </div>

        {/* Section Options avancées */}
        <div className="mb-8">
          <button
            className="w-full px-3 py-3 bg-gray-200 text-gray-800 border-none rounded-lg text-sm font-bold cursor-pointer transition-all duration-300 mb-4 hover:bg-gray-300"
            onClick={() => setShowAdvanced(!showAdvanced)}
          >
            ⚙️ {showAdvanced ? t.hideAdvanced : t.showAdvanced} {t.advancedOptions}
          </button>

          {showAdvanced && (
            <div className="bg-gray-50 rounded-xl p-5 animate-[slideIn_0.3s_ease]">
              <div className="mb-5">
                <label className="block font-bold text-gray-800 mb-2">{t.audioFormat}</label>
                <select
                  value={audioFormat}
                  onChange={(e) => setAudioFormat(e.target.value)}
                  className="w-full px-3 py-3 border-2 border-gray-300 rounded-lg text-sm bg-white cursor-pointer transition-all duration-300 focus:outline-none focus:border-[#667eea]"
                >
                  {audioFormats.map(format => (
                    <option key={format.value} value={format.value}>
                      {format.label}
                    </option>
                  ))}
                </select>
                <small className="block mt-2 text-gray-600 text-xs">{t.formatHint}</small>
              </div>

              <div>
                <label className="block font-bold text-gray-800 mb-2">{t.audioQuality}</label>
                <select
                  value={audioQuality}
                  onChange={(e) => setAudioQuality(e.target.value)}
                  className="w-full px-3 py-3 border-2 border-gray-300 rounded-lg text-sm bg-white cursor-pointer transition-all duration-300 focus:outline-none focus:border-[#667eea]"
                >
                  {qualityLevels.map(level => (
                    <option key={level.value} value={level.value}>
                      {level.label}
                    </option>
                  ))}
                </select>
                <small className="block mt-2 text-gray-600 text-xs">{t.qualityHint}</small>
              </div>
            </div>
          )}
        </div>

        {/* Section Playlist */}
        <div className="mb-5">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg text-gray-800 font-bold">
              {t.myPlaylist} ({songs.filter(s => s.trim() !== '').length})
            </h2>
          </div>

          <div className="bg-white border-2 border-gray-200 rounded-xl max-h-[400px] overflow-y-auto p-2.5 mb-3 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-track]:rounded-lg [&::-webkit-scrollbar-thumb]:bg-[#667eea] [&::-webkit-scrollbar-thumb]:rounded-lg [&::-webkit-scrollbar-thumb:hover]:bg-[#764ba2]">
            {songs.map((song, index) => (
              <div key={index} className="flex gap-2 mb-2.5 items-center">
                <input
                  type="text"
                  value={song}
                  onChange={(e) => updateSong(index, e.target.value)}
                  placeholder={`${t.songPlaceholder} ${index + 1} (Artiste - Titre)`}
                  className="flex-1 px-3 py-3 border-2 border-gray-200 rounded-lg text-sm transition-all duration-300 focus:outline-none focus:border-[#667eea]"
                />
                {songs.length > 1 && (
                  <button
                    className="px-3 py-2 bg-red-500 text-white border-none rounded-md cursor-pointer text-sm font-bold transition-all duration-300 hover:bg-red-600 hover:scale-105"
                    onClick={() => removeSongInput(index)}
                    title={t.remove}
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>

          <button
            className="w-full px-3 py-3 bg-green-500 text-white border-none rounded-lg text-sm font-bold cursor-pointer transition-all duration-300 mb-5 hover:bg-green-600 hover:-translate-y-0.5"
            onClick={addSongInput}
          >
            {t.addSong}
          </button>
        </div>

        {/* Bouton de téléchargement */}
        <button
          className="w-full px-4 py-4 bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white border-none rounded-xl text-base font-bold cursor-pointer transition-all duration-300 mb-5 hover:shadow-[0_10px_25px_rgba(102,126,234,0.4)] hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed"
          onClick={downloadSelected}
          disabled={downloading}
        >
          {downloading ? t.downloading : t.download}
        </button>

        {/* Statut */}
        {status && (
          <div className="bg-blue-50 border-l-4 border-[#667eea] rounded-lg p-4 text-gray-800 text-sm break-words animate-[slideIn_0.3s_ease]">
            {status}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
