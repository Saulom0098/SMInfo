export interface Language {
  id: number;
  name: string;
  level: string;
  details: string;
}

export const languages = {
  pt: [
    { name: 'Português', level: 'Nativo', details: 'Fluente em leitura, escrita e conversação' },
    { name: 'Inglês', level: 'Avançado', details: 'Leitura e escrita técnica avançada, conversação intermediária' },
  ],
  en: [
    { name: 'Portuguese', level: 'Native', details: 'Fluent in reading, writing, and conversation' },
    { name: 'English', level: 'Advanced', details: 'Advanced technical reading and writing, intermediate conversation' },
  ]
};

export function getLanguages() {
  let lang = 'pt';
  if (typeof window !== 'undefined') {
    lang = localStorage.getItem('lang') || 'pt';
  }
  return languages[lang];
} 