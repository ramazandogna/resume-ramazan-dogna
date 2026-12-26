// The languages of the page. The words themselves are in `words`, one file for each, so a
// visitor loads only their own.
import type { en } from './words/en';

export type Words = typeof en;
export type Tongue = 'tr' | 'en' | 'de' | 'es' | 'fr' | 'pt' | 'ru' | 'ar' | 'hi' | 'zh' | 'ja' | 'ko';
/** The languages of the app, in its order and by the names that their speakers use. */
export const LANGUAGES: [Tongue, string][] = [
  ['tr', 'Türkçe'], ['en', 'English'], ['de', 'Deutsch'], ['es', 'Español'], ['fr', 'Français'], ['pt', 'Português'],
  ['ru', 'Русский'], ['ar', 'العربية'], ['hi', 'हिन्दी'], ['zh', '简体中文'], ['ja', '日本語'], ['ko', '한국어']
];
export const HELLO: [Tongue, string][] = [['tr', 'Merhaba'], ['en', 'Hello'], ['zh', '你好'], ['hi', 'नमस्ते'], ['es', 'Hola'], ['ar', 'مرحبا'], ['fr', 'Bonjour'], ['pt', 'Olá'], ['ru', 'Привет'], ['ja', 'こんにちは'], ['de', 'Hallo'], ['ko', '안녕하세요']];
