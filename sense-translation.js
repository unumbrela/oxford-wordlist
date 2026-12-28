// A page shares one on-device translator for each target language.
function createSenseTranslator(targetLanguage) {
  const api = globalThis.Translator;
  const options = { sourceLanguage: 'en', targetLanguage };
  const supported = ['zh', 'zh-Hant'].includes(targetLanguage)
    && typeof api?.availability === 'function' && typeof api.create === 'function';
  let session;
  let ready = false;

  async function availability() {
    if (!supported) return 'unavailable';
    if (session) return ready ? 'available' : 'downloading';
    try {
      const state = await api.availability(options);
      return ['available', 'downloadable', 'downloading'].includes(state) ? state : 'unavailable';
    } catch {
      return 'unavailable';
    }
  }

  function createSession(onProgress) {
    const settings = { ...options };
    if (onProgress) {
      settings.monitor = monitor => {
        monitor.addEventListener('downloadprogress', event => onProgress(Math.round(event.loaded * 100)));
      };
    }
    return api.create(settings);
  }

  async function translate(text, onProgress) {
    if (!supported) throw new Error('On-device translation unavailable');
    // Start creation before the first await to preserve user activation for downloads.
    const task = session ??= createSession(onProgress);
    try {
      const translator = await task;
      ready = true;
      // Share the model only. Each call translates its own sense independently.
      const result = (await translator.translate(text)).trim();
      if (!result) throw new Error('Empty translation');
      return result;
    } catch (error) {
      if (session === task) {
        session = undefined;
        ready = false;
      }
      throw error;
    }
  }

  return { availability, translate };
}
