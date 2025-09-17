export const speak = (text: string, lang: string = 'zh-CN'): void => {
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.9;
    window.speechSynthesis.cancel(); // Cancel any previous speech
    window.speechSynthesis.speak(utterance);
  } else {
    console.error('Text-to-Speech not supported in this browser.');
    alert('Text-to-Speech is not supported in this browser.');
  }
};