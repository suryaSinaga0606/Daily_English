import { useState, useCallback, useEffect, useRef } from 'react';

export function useSpeechSynthesis() {
  const [speakingText, setSpeakingText] = useState(null);
  const [activeLineIndex, setActiveLineIndex] = useState(null);
  const [isSupported, setIsSupported] = useState(false);
  const [accent, setAccent] = useState('en-US'); // 'en-US' | 'en-GB'
  const [rate, setRate] = useState(0.95); // 0.75 | 0.95 | 1.15
  const [voices, setVoices] = useState([]);
  const [audioStatusMessage, setAudioStatusMessage] = useState(null);
  const sequenceCancelledRef = useRef(false);

  useEffect(() => {
    const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
    setIsSupported(supported);

    if (!supported) {
      setAudioStatusMessage('Browser Anda tidak mendukung Web Speech API.');
      return undefined;
    }

    const loadVoices = () => {
      const available = window.speechSynthesis.getVoices() || [];
      setVoices(available);
    };

    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);

    return () => {
      sequenceCancelledRef.current = true;
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
      window.speechSynthesis.cancel();
    };
  }, []);

  const pickVoice = useCallback(
    (targetLang) => {
      if (!voices.length) return null;
      const exact = voices.find((v) => v.lang.toLowerCase() === targetLang.toLowerCase());
      if (exact) return exact;
      const prefix = targetLang.slice(0, 2).toLowerCase();
      return voices.find((v) => v.lang.toLowerCase().startsWith(prefix)) || null;
    },
    [voices]
  );

  const stop = useCallback(() => {
    sequenceCancelledRef.current = true;
    if (isSupported) {
      window.speechSynthesis.cancel();
    }
    setSpeakingText(null);
    setActiveLineIndex(null);
  }, [isSupported]);

  const playUtterance = useCallback(
    (text, customRate) => {
      if (!text) return;
      sequenceCancelledRef.current = true;
      setActiveLineIndex(null);

      if (!isSupported) {
        setAudioStatusMessage('Audio tidak tersedia pada peramban ini (Web Speech API tidak didukung).');
        setSpeakingText(text);
        setTimeout(() => setSpeakingText(null), 900);
        return;
      }

      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = accent;
      const selectedVoice = pickVoice(accent);
      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }
      utterance.rate = customRate ?? rate;
      utterance.onstart = () => {
        setAudioStatusMessage(null);
        setSpeakingText(text);
      };
      utterance.onend = () => setSpeakingText(null);
      utterance.onerror = () => {
        setSpeakingText(null);
        setAudioStatusMessage('Pemutaran audio terhenti atau tidak tersedia di perangkat ini.');
      };

      setSpeakingText(text);
      window.speechSynthesis.speak(utterance);
    },
    [isSupported, accent, rate, pickVoice]
  );

  const speak = useCallback(
    (text, customRate) => {
      if (!text) return;
      if (speakingText === text) {
        stop();
        return;
      }
      playUtterance(text, customRate);
    },
    [speakingText, stop, playUtterance]
  );

  const repeat = useCallback(
    (text, customRate) => {
      if (!text) return;
      playUtterance(text, customRate);
    },
    [playUtterance]
  );

  const speakSequence = useCallback(
    (lines = [], sequenceKey = '__sequence__', { forceReplay = false } = {}) => {
      if (!lines.length) return;

      if (!forceReplay && speakingText === sequenceKey) {
        stop();
        return;
      }

      if (!isSupported) {
        setAudioStatusMessage('Pemutaran dialog tidak tersedia karena Web Speech API tidak didukung.');
        return;
      }

      window.speechSynthesis.cancel();
      sequenceCancelledRef.current = false;
      setSpeakingText(sequenceKey);

      let index = 0;
      const speakNext = () => {
        if (sequenceCancelledRef.current || index >= lines.length) {
          setSpeakingText(null);
          setActiveLineIndex(null);
          return;
        }

        const currentLine = lines[index];
        setActiveLineIndex(index);

        const utterance = new SpeechSynthesisUtterance(currentLine);
        utterance.lang = accent;
        const selectedVoice = pickVoice(accent);
        if (selectedVoice) utterance.voice = selectedVoice;
        utterance.rate = rate;

        utterance.onend = () => {
          index += 1;
          speakNext();
        };
        utterance.onerror = () => {
          setSpeakingText(null);
          setActiveLineIndex(null);
          setAudioStatusMessage('Pemutaran dialog terhenti atau tidak tersedia di perangkat ini.');
        };

        window.speechSynthesis.speak(utterance);
      };

      speakNext();
    },
    [isSupported, speakingText, accent, rate, pickVoice, stop]
  );

  const hasUkVoice = voices.some((v) => v.lang.toLowerCase().includes('gb'));
  const hasUsVoice = voices.some((v) => v.lang.toLowerCase().includes('us'));

  return {
    speak,
    repeat,
    speakSequence,
    stop,
    speakingText,
    activeLineIndex,
    isSupported,
    accent,
    setAccent,
    rate,
    setRate,
    hasUkVoice,
    hasUsVoice,
    audioStatusMessage,
  };
}
