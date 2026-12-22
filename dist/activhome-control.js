// Activhome Control - v0.1.3
//
// CHANGELOG v0.1.3 (release v0.2.5):
// - FIX MISES À JOUR: les composants étaient importés sans le paramètre de version
//   de Marketplace (?hacstag=…) : le navigateur gardait en cache l'ancien fichier
//   (ex. Feedback 0.7.0 après la mise à jour 0.8.0), surtout sur tablette.
//   Chaque composant reprend maintenant le paramètre du point d'entrée, plus la
//   version de la suite : une mise à jour change toutes les adresses.
//
// CHANGELOG v0.1.2 (release v0.2.3):
// - CORRECTIF INSTALLATION: hacs.json enregistré sans BOM (caractère invisible en tête
//   de fichier) ; HACS refusait la mise à jour (« missing the hacs.json file »).
//
// CHANGELOG v0.1.1:
// - FIX: chargement automatique des composants Activhome Control.
// - FIX: une seule ressource Lovelace est désormais nécessaire.
//
// Point d'entrée de la suite Activhome Control.

(async () => {
  const VERSION = "0.1.3";

  const baseUrl = new URL(".", import.meta.url);

  const components = [
    "activhome-feedback.js",
    "activhome-system-health.js",
    "activhome-maintenance.js",
    "activhome-device-info.js",
    "activhome-feedback-card.js",
  ];

  try {
    for (const component of components) {
      const url = new URL(component, baseUrl);
      // Reprend ?hacstag=… de la ressource Lovelace et ajoute la version :
      // l'adresse change à chaque mise à jour, le cache ne sert plus l'ancien.
      new URL(import.meta.url).searchParams.forEach((value, key) => {
        url.searchParams.set(key, value);
      });
      url.searchParams.set("v", VERSION);
      await import(url.href);
    }

    console.info(`[Activhome Control] v${VERSION} chargé`);
  } catch (error) {
    console.error(
      `[Activhome Control] v${VERSION} - erreur de chargement :`,
      error
    );
  }
})();