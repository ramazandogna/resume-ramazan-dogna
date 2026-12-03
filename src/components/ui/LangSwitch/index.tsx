import { useLang, type Lang } from '../../../i18n/lang';

const OPTIONS: { lang: Lang; label: string; title: string }[] = [
  { lang: 'en', label: 'EN', title: 'English' },
  { lang: 'tr', label: 'TR', title: 'Türkçe' },
  { lang: 'ja', label: '日本語', title: '日本語（履歴書・職務経歴書）' }
];

export default function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <div className="lang-switch" role="group" aria-label="Language">
      {OPTIONS.map((o) => (
        <button
          key={o.lang}
          type="button"
          lang={o.lang}
          title={o.title}
          aria-pressed={lang === o.lang}
          onClick={() => setLang(o.lang)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
