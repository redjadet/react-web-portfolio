import type { Locale } from '../i18n/locale'

export type ProfileCopy = {
  /** "Title | Specialisation" — the hero splits on " | ". */
  role: string
  headline: string
  basedLine: string
  availabilityLine: string
  location: string
  arrangements: string
  contactTitle: string
  contactNote: string
}

/** Shared identity — not localized. Availability copy lives in `profileCopy`. */
export const profile = {
  name: 'İlker Sevim',
  email: 'ilkersevim2007@gmail.com',
  links: {
    github: 'https://github.com/redjadet',
    linkedin: 'https://www.linkedin.com/in/ilker-sevim-95020820/',
    portfolioRepo: 'https://github.com/redjadet/react-web-portfolio',
  },
} as const

export const profileCopyEn: ProfileCopy = {
  role: 'Senior Mobile Engineer | Flutter & Native iOS',
  headline:
    'I build Flutter and native iOS apps and decide what to ship now, what code to share, and what needs more work before release. I bring 10+ years of experience in mobile engineering.',
  basedLine: 'Based in Istanbul, Türkiye · UTC+3',
  availabilityLine: 'Available for remote, hybrid and contract opportunities.',
  location: 'Istanbul, Türkiye · UTC+3',
  arrangements: 'Remote, hybrid in Istanbul, or contract-based',
  contactTitle: 'Available for Flutter and iOS Engineering Roles',
  contactNote:
    'I’m based in Istanbul, Türkiye, and available for remote opportunities, hybrid positions in Istanbul, and contract-based mobile development projects.',
}

export const profileCopyTr: ProfileCopy = {
  role: 'Kıdemli Mobil Yazılım Mühendisi | Flutter ve Native iOS',
  headline:
    'Flutter ve native iOS uygulamaları geliştiriyorum. Hangi özellikleri şimdi yayımlayacağıma, hangi kodu paylaşacağıma ve nelerin yayından önce ek çalışma gerektirdiğine karar veriyorum. Mobil yazılımda 10 yılı aşkın deneyimim var.',
  basedLine: 'İstanbul, Türkiye · UTC+3',
  availabilityLine:
    'Uzaktan, hibrit ve sözleşmeli çalışma fırsatlarına açığım.',
  location: 'İstanbul, Türkiye · UTC+3',
  arrangements: 'Uzaktan, İstanbul’da hibrit veya sözleşmeli',
  contactTitle: 'Flutter ve iOS Mühendisliği Rollerine Açığım',
  contactNote:
    'İstanbul’da yaşıyorum; uzaktan çalışma fırsatlarına, İstanbul’da hibrit pozisyonlara ve sözleşmeli mobil uygulama geliştirme projelerine açığım.',
}

export const profileCopyFr: ProfileCopy = {
  role: 'Ingénieur mobile senior | Flutter et iOS natif',
  headline:
    'Je développe des apps Flutter et iOS natives. Je choisis ce qui peut sortir maintenant, le code à partager et ce qui demande du travail avant la sortie. Je travaille dans le mobile depuis plus de 10 ans.',
  basedLine: 'Basé à Istanbul, Türkiye · UTC+3',
  availabilityLine:
    'Disponible pour des missions à distance, hybrides et en contrat.',
  location: 'Istanbul, Türkiye · UTC+3',
  arrangements: 'À distance, hybride à Istanbul ou en contrat',
  contactTitle: 'Disponible pour des postes d’ingénierie Flutter et iOS',
  contactNote:
    'Je suis basé à Istanbul, en Türkiye, et disponible pour des opportunités à distance, des postes hybrides à Istanbul et des missions de développement mobile sous contrat.',
}

export const profileCopyEs: ProfileCopy = {
  role: 'Ingeniero móvil sénior | Flutter e iOS nativo',
  headline:
    'Desarrollo apps con Flutter y para iOS nativo. Decido qué publicar ahora, qué código compartir y qué necesita más trabajo antes del lanzamiento. Tengo más de 10 años de experiencia en ingeniería móvil.',
  basedLine: 'Con sede en Estambul, Türkiye · UTC+3',
  availabilityLine:
    'Disponible para oportunidades remotas, híbridas y por contrato.',
  location: 'Estambul, Türkiye · UTC+3',
  arrangements: 'Remoto, híbrido en Estambul o por contrato',
  contactTitle: 'Disponible para puestos de ingeniería Flutter e iOS',
  contactNote:
    'Resido en Estambul, Türkiye, y estoy disponible para oportunidades remotas, puestos híbridos en Estambul y proyectos de desarrollo móvil por contrato.',
}

export const profileCopyDe: ProfileCopy = {
  role: 'Senior Mobile Engineer | Flutter & natives iOS',
  headline:
    'Ich entwickle Flutter-Apps und native iOS-Apps. Ich entscheide, was jetzt veröffentlicht werden kann, welcher Code sich gemeinsam nutzen lässt und was vor dem Release noch Arbeit braucht. In der mobilen Entwicklung arbeite ich seit über 10 Jahren.',
  basedLine: 'Ansässig in Istanbul, Türkiye · UTC+3',
  availabilityLine: 'Verfügbar für Remote-, Hybrid- und Vertragsprojekte.',
  location: 'Istanbul, Türkiye · UTC+3',
  arrangements: 'Remote, hybrid in Istanbul oder vertragsbasiert',
  contactTitle: 'Verfügbar für Flutter- und iOS-Engineering-Rollen',
  contactNote:
    'Ich lebe in Istanbul, Türkiye, und bin offen für Remote-Stellen, Hybrid-Positionen in Istanbul und vertragsbasierte Mobile-Projekte.',
}

export const profileCopyIt: ProfileCopy = {
  role: 'Senior Mobile Engineer | Flutter e iOS nativo',
  headline:
    'Sviluppo app con Flutter e per iOS nativo. Decido cosa rilasciare subito, quale codice condividere e cosa richiede altro lavoro prima del rilascio. Ho oltre 10 anni di esperienza nello sviluppo mobile.',
  basedLine: 'Sede a Istanbul, Türkiye · UTC+3',
  availabilityLine: 'Disponibile per opportunità remote, ibride e a contratto.',
  location: 'Istanbul, Türkiye · UTC+3',
  arrangements: 'Da remoto, ibrido a Istanbul o a contratto',
  contactTitle: 'Disponibile per ruoli di ingegneria Flutter e iOS',
  contactNote:
    'Vivo a Istanbul, in Türkiye, e sono disponibile per opportunità da remoto, posizioni ibride a Istanbul e progetti di sviluppo mobile a contratto.',
}

export const profileCopyAr: ProfileCopy = {
  role: 'مهندس تطبيقات جوال أول | Flutter وiOS الأصلي',
  headline:
    'أطوّر تطبيقات باستخدام Flutter وتطبيقات iOS أصلية. أحدد ما يمكن إصداره الآن، وأي شيفرة يمكن مشاركتها، وما يحتاج إلى مزيد من العمل قبل الإصدار. لديّ أكثر من 10 سنوات من الخبرة في هندسة تطبيقات الجوال.',
  basedLine: 'مقيم في إسطنبول، تركيا · UTC+3',
  availabilityLine: 'متاح لفرص العمل عن بُعد والهجينة والتعاقدية.',
  location: 'إسطنبول، تركيا · UTC+3',
  arrangements: 'عن بُعد أو هجين في إسطنبول أو بعقود',
  contactTitle: 'متاح لوظائف هندسة Flutter وiOS',
  contactNote:
    'أقيم في إسطنبول، تركيا، وأنا متاح لفرص العمل عن بُعد، والوظائف الهجينة في إسطنبول، ومشاريع تطوير تطبيقات الجوال بالعقود.',
}

export const profileCopyJa: ProfileCopy = {
  role: 'シニアモバイルエンジニア | Flutter とネイティブ iOS',
  headline:
    'Flutter とネイティブ iOS のアプリを開発しています。何を先にリリースするか、どのコードを共通化するか、リリース前に何を改善するかを判断します。モバイル開発の経験は 10 年以上です。',
  basedLine: 'トルコ・イスタンブール在住 · UTC+3',
  availabilityLine: 'リモート、ハイブリッド、契約ベースの案件に対応可能です。',
  location: 'トルコ・イスタンブール · UTC+3',
  arrangements: 'リモート、イスタンブールでのハイブリッド、または契約',
  contactTitle: 'Flutter / iOS エンジニア職に対応可能です',
  contactNote:
    'トルコ・イスタンブール在住で、リモート勤務、イスタンブールでのハイブリッド勤務、契約ベースのモバイル開発案件に対応できます。',
}

export const profileCopyZh: ProfileCopy = {
  role: '高级移动工程师 | Flutter 与原生 iOS',
  headline:
    '我开发 Flutter 和原生 iOS 应用，判断哪些功能可以先上线、哪些代码值得共用、哪些工作必须在上线前完成。我有 10 年以上的移动开发经验。',
  basedLine: '常驻土耳其伊斯坦布尔 · UTC+3',
  availabilityLine: '可接受远程、混合办公及合同制机会。',
  location: '土耳其伊斯坦布尔 · UTC+3',
  arrangements: '远程、伊斯坦布尔混合办公或合同制',
  contactTitle: '可承接 Flutter 与 iOS 工程岗位',
  contactNote:
    '我常驻土耳其伊斯坦布尔，可接受远程工作、伊斯坦布尔的混合办公岗位以及合同制移动开发项目。',
}

export const profileCopy: Record<Locale, ProfileCopy> = {
  en: profileCopyEn,
  tr: profileCopyTr,
  fr: profileCopyFr,
  es: profileCopyEs,
  de: profileCopyDe,
  it: profileCopyIt,
  ar: profileCopyAr,
  ja: profileCopyJa,
  zh: profileCopyZh,
}
