const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export async function askSchemeAI({ schemeName, question, language, verifiedContext }) {
  try {
    const res = await fetch(`${API_BASE}/api/ai/explain`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        scheme_name: schemeName,
        question,
        language,
        verified_context: verifiedContext,
      }),
    });
    if (!res.ok) {
      throw new Error('Backend unavailable');
    }
    return await res.json();
  } catch {
    return {
      available: false,
      answer:
        language === 'kn'
          ? 'AI ಸಹಾಯಕ ಪ್ರಸ್ತುತ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಈ ಪುಟದಲ್ಲಿರುವ ಅಧಿಕೃತ ಹಂತ-ಹಂತದ ಮಾರ್ಗದರ್ಶಿಯನ್ನು ಓದಿ.'
          : 'AI helper is currently offline. Please refer to the verified step-by-step guide on this page.',
    };
  }
}

