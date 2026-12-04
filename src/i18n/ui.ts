import { useLang } from './lang';

const en = {
  role: 'Software Engineer',
  location: 'Tokyo, Japan',
  siteTooltip:
    'Years ago, I accidentally wrote my last name as "Dogna" instead of "Dogan," and since then, I\'ve been using it that way on all my social media accounts.',
  about: 'About',
  work: 'Work Experience',
  projects: 'Projects',
  skills: 'Skills',
  noPublicLink: 'No Public Link',
  downloadCv: 'Download CV',
  sections: 'Contents',
  enlarge: 'Enlarge screenshot of',
  close: 'Close',
  lab: {
    nav: 'AI Product Management',
    eyebrow: 'In production · used every day',
    title: 'AI Product Management',
    teaser:
      'Software people rely on in daily life — a whistleblowing platform for companies, an English coaching platform for teens, a Japanese CV builder for foreigners, a study game. I lead each one end to end as the engineer and product manager, with AI coding agents as my development team.',
    open: 'Turn the lights off',
    close: 'Back to the light',
    intro:
      'These are professional products with real users, not experiments. On each one I own the problem, the architecture and the quality bar — security, privacy, tests, accessibility — and use AI agents to build at the pace of a team rather than a single developer. Every change is specified and reviewed by me before it ships.'
  }
};

export type UiText = typeof en;

const tr: UiText = {
  role: 'Yazılım Mühendisi',
  location: 'Tokyo, Japonya',
  siteTooltip:
    'Yıllar önce soyadımı yanlışlıkla "Dogan" yerine "Dogna" yazdım ve o günden beri tüm sosyal medya hesaplarımda böyle kullanıyorum.',
  about: 'Hakkımda',
  work: 'İş Deneyimi',
  projects: 'Projeler',
  skills: 'Yetenekler',
  noPublicLink: 'Herkese açık bağlantı yok',
  downloadCv: 'CV İndir',
  sections: 'İçindekiler',
  enlarge: 'Ekran görüntüsünü büyüt:',
  close: 'Kapat',
  lab: {
    nav: 'AI Ürün Yönetimi',
    eyebrow: 'Kullanımda · her gün',
    title: 'AI Ürün Yönetimi',
    teaser:
      'İnsanların gündelik hayatta kullandığı yazılımlar — şirketler için bir etik bildirim platformu, gençler için bir İngilizce koçluk platformu, yabancılar için Japonca CV oluşturucu, bir ders çalışma oyunu. Her birini mühendis ve ürün yöneticisi olarak uçtan uca yönetiyorum; geliştirme ekibim yapay zekâ kodlama ajanları.',
    open: 'Işıkları kapat',
    close: 'Aydınlığa dön',
    intro:
      'Bunlar deneme değil, gerçek kullanıcıları olan profesyonel ürünler. Her birinde problemi, mimariyi ve kalite çıtasını — güvenlik, gizlilik, testler, erişilebilirlik — ben belirliyorum; yapay zekâ ajanlarıyla tek bir geliştiricinin değil, bir ekibin hızında üretiyorum. Yayına çıkan her değişikliği ben tanımlıyor ve inceliyorum.'
  }
};

export function useUi(): UiText {
  return useLang().lang === 'tr' ? tr : en;
}
