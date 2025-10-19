#![cfg_attr(all(not(debug_assertions), target_os = "windows"), windows_subsystem = "windows")]

use std::process::Command;

#[tauri::command]
fn download_song(song: String, format: String, quality: String) -> Result<String, String> {
    // Vérifier et installer yt-dlp si nécessaire
    let check = Command::new("which")
        .arg("yt-dlp")
        .output();

    if check.is_err() || !check.unwrap().status.success() {
        println!("📦 Installation de yt-dlp...");

        let home = std::env::var("HOME").unwrap_or_else(|_| "/tmp".to_string());
        let yt_dlp_path = format!("{}/bin/yt-dlp", home);

        // Créer le dossier bin s'il n'existe pas
        std::fs::create_dir_all(format!("{}/bin", home)).ok();

        // Télécharger yt-dlp avec curl
        let download = Command::new("curl")
            .arg("-L")
            .arg("https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp")
            .arg("-o")
            .arg(&yt_dlp_path)
            .output();

        if let Ok(output) = download {
            if !output.status.success() {
                return Err(format!("Erreur téléchargement yt-dlp: {}", String::from_utf8_lossy(&output.stderr)));
            }
        } else {
            return Err("Impossible de télécharger yt-dlp".to_string());
        }

        // Rendre exécutable
        Command::new("chmod")
            .arg("+x")
            .arg(&yt_dlp_path)
            .output()
            .ok();

        // Ajouter au PATH
        std::env::set_var("PATH", format!("{}:{}/.local/bin:{}", format!("{}/bin", home), home, std::env::var("PATH").unwrap_or_default()));
    }

    // Utiliser yt-dlp pour rechercher et télécharger directement
    let search_query = format!("ytsearch1:{}", song);

    // Télécharger avec yt-dlp
    let output_dir = format!("{}/.music-downloader", std::env::var("HOME").unwrap());
    std::fs::create_dir_all(&output_dir).ok();

    let filename = format!("{}/{}.{}", output_dir, song.replace(" ", "_").replace("/", "_"), format);

    // Télécharger avec yt-dlp
    let output = Command::new("yt-dlp")
        .arg("-f")
        .arg("bestaudio[ext=m4a]/bestaudio/best")
        .arg("--extract-audio")
        .arg("--audio-format")
        .arg(&format)
        .arg("--audio-quality")
        .arg(&quality)
        .arg("--output")
        .arg(&filename)
        .arg(&search_query)
        .output()
        .map_err(|e| format!("Erreur lancement yt-dlp: {}", e))?;

    if output.status.success() {
        Ok(format!("✅ {} téléchargée", song))
    } else {
        Err(format!("❌ Erreur: {}", String::from_utf8_lossy(&output.stderr)))
    }
}

#[tauri::command]
fn get_music_folder() -> String {
    format!("{}/.music-downloader", std::env::var("HOME").unwrap())
}

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![download_song, get_music_folder])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
