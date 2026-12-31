// The iPhone parts of the game: real haptics, and a save that iOS will not clear.
const { Haptics } = capacitorHaptics, { Preferences } = capacitorPreferences;
if (Capacitor.isNativePlatform()) {
  // A single number is a light tap; a pattern becomes one stronger hit.
  window.nativeBuzz = p => {
    const strong = Array.isArray(p);
    Haptics.impact({ style: !strong ? 'LIGHT' : p.length > 3 ? 'HEAVY' : 'MEDIUM' }).catch(() => {});
  };
  window.nativeSave = v => { Preferences.set({ key: 'tallpour', value: v }).catch(() => {}); };
}
const nativeReady = (async () => {
  if (!Capacitor.isNativePlatform()) return;
  try {
    const { value } = await Promise.race([Preferences.get({ key: 'tallpour' }), new Promise((_, no) => setTimeout(no, 1500))]);
    if (value) localStorage.setItem('tallpour', value);
  } catch {}
})();
