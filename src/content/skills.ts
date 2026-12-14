import type { Locale } from '../i18n/locale'

export type SkillGroup = { id: string; title: string; note: string; items: string[] }

const shared = {
  flutter: ["BLoC", "Cubit", "Riverpod", "Clean Architecture", "Platform Channels"],
  apple: ["Swift", "UIKit", "Objective-C", "Objective-C++", "SwiftUI", "SwiftData"],
  cross: ["Qt", "QML", "Flutter", "Java / JNI", "Swift / Kotlin integration"],
  architecture: ["OOP", "SOLID", "MVVM", "Dependency injection", "Modularization"],
  data: ["WebRTC", "REST", "GraphQL", "SQLite", "Realm", "Firebase"],
  additional: ["C++", "C#", "React", "TypeScript", "Kotlin", "Jetpack Compose"],
}

type Copy = { titles: string[]; notes: [string, string, string]; architecture: string[]; quality: string[]; ai: string[] }

const copy: Record<Locale, Copy> = {
  en: {
    titles: ["Flutter & Dart", "Native Apple", "Cross-Platform", "Architecture", "Communication & Data", "Quality & Delivery", "Additional", "AI-Assisted Development"],
    notes: ["Professional work: Swift, UIKit, Objective-C and Objective-C++. SwiftUI, SwiftData and Swift Concurrency come from portfolio projects.", "Firebase: client integrations in Flutter apps. The TypeScript Cloud Functions backend is a personal project, not commercial backend experience.", "Kotlin and Jetpack Compose are personal portfolio work; my commercial Android experience is native Java (AMVG) plus Kotlin Platform Channels in Flutter. C++ and C# are foundational knowledge, not primary languages. React and TypeScript are personal projects."],
    architecture: ["OOP", "SOLID", "MVVM", "Dependency injection", "Modularization"],
    quality: ["Unit tests", "Widget tests", "UI tests", "Integration tests", "Fastlane", "Jenkins", "CI/CD"],
    ai: ["Cursor", "Codex", "Code review", "Test generation and verification"],
  },
  tr: {
    titles: ["Flutter ve Dart", "Native Apple", "Çapraz Platform", "Mimari", "İletişim ve Veri", "Kalite ve Teslimat", "Ek Yetkinlikler", "Yapay Zekâ Destekli Geliştirme"],
    notes: ["Profesyonel iş: Swift, UIKit, Objective-C ve Objective-C++. SwiftUI, SwiftData ve Swift Concurrency portfolyo projelerinden gelir.", "Firebase: Flutter uygulamalarındaki istemci entegrasyonları. TypeScript Cloud Functions arka ucu kişisel bir projedir, ticari arka uç deneyimi değildir.", "Kotlin ve Jetpack Compose kişisel portfolyo çalışmasıdır; ticari Android deneyimim AMVG’de native Java ve Flutter’daki Kotlin Platform Channel’lardır. C++ ve C# temel bilgi düzeyindedir, ana dillerim değildir. React ve TypeScript kişisel projelerdir."],
    architecture: ["OOP", "SOLID", "MVVM", "Bağımlılık enjeksiyonu", "Modülerleştirme"],
    quality: ["Birim testleri", "Widget testleri", "UI testleri", "Entegrasyon testleri", "Fastlane", "Jenkins", "CI/CD"],
    ai: ["Cursor", "Codex", "Kod incelemesi", "Test üretimi ve doğrulama"],
  },
  fr: {
    titles: ["Flutter et Dart", "Apple natif", "Multiplateforme", "Architecture", "Communication et données", "Qualité et livraison", "Compétences complémentaires", "Développement assisté par l’IA"],
    notes: ["Travail professionnel : Swift, UIKit, Objective-C et Objective-C++. SwiftUI, SwiftData et Swift Concurrency proviennent de projets de portfolio.", "Firebase : intégrations côté client dans des apps Flutter. Le backend Cloud Functions en TypeScript est un projet personnel, pas une expérience backend commerciale.", "Kotlin et Jetpack Compose relèvent du portfolio personnel ; mon expérience Android commerciale est du Java natif (AMVG) et des Platform Channels Kotlin dans Flutter. C++ et C# sont des connaissances de base, pas mes langages principaux. React et TypeScript sont des projets personnels."],
    architecture: ["POO", "SOLID", "MVVM", "Injection de dépendances", "Modularisation"],
    quality: ["Tests unitaires", "Tests de widgets", "Tests d’interface", "Tests d’intégration", "Fastlane", "Jenkins", "CI/CD"],
    ai: ["Cursor", "Codex", "Revue de code", "Génération et vérification de tests"],
  },
  es: {
    titles: ["Flutter y Dart", "Apple nativo", "Multiplataforma", "Arquitectura", "Comunicación y datos", "Calidad y entrega", "Adicionales", "Desarrollo asistido por IA"],
    notes: ["Trabajo profesional: Swift, UIKit, Objective-C y Objective-C++. SwiftUI, SwiftData y Swift Concurrency proceden de proyectos de portafolio.", "Firebase: integraciones de cliente en apps Flutter. El backend de Cloud Functions en TypeScript es un proyecto personal, no experiencia comercial de backend.", "Kotlin y Jetpack Compose son trabajo de portafolio personal; mi experiencia comercial en Android es Java nativo (AMVG) y Platform Channels de Kotlin en Flutter. C++ y C# son conocimientos básicos, no mis lenguajes principales. React y TypeScript son proyectos personales."],
    architecture: ["POO", "SOLID", "MVVM", "Inyección de dependencias", "Modularización"],
    quality: ["Pruebas unitarias", "Pruebas de widgets", "Pruebas de UI", "Pruebas de integración", "Fastlane", "Jenkins", "CI/CD"],
    ai: ["Cursor", "Codex", "Revisión de código", "Generación y verificación de pruebas"],
  },
  de: {
    titles: ["Flutter & Dart", "Natives Apple", "Plattformübergreifend", "Architektur", "Kommunikation & Daten", "Qualität & Delivery", "Zusätzlich", "KI-gestützte Entwicklung"],
    notes: ["Berufliche Arbeit: Swift, UIKit, Objective-C und Objective-C++. SwiftUI, SwiftData und Swift Concurrency stammen aus Portfolio-Projekten.", "Firebase: Client-Integrationen in Flutter-Apps. Das TypeScript-Cloud-Functions-Backend ist ein persönliches Projekt, keine kommerzielle Backend-Erfahrung.", "Kotlin und Jetpack Compose sind persönliche Portfolio-Arbeit; meine kommerzielle Android-Erfahrung ist natives Java (AMVG) sowie Kotlin-Platform-Channels in Flutter. C++ und C# sind Grundkenntnisse, keine Hauptsprachen. React und TypeScript sind persönliche Projekte."],
    architecture: ["OOP", "SOLID", "MVVM", "Dependency Injection", "Modularisierung"],
    quality: ["Unit-Tests", "Widget-Tests", "UI-Tests", "Integrationstests", "Fastlane", "Jenkins", "CI/CD"],
    ai: ["Cursor", "Codex", "Code-Review", "Testgenerierung und -verifikation"],
  },
  it: {
    titles: ["Flutter e Dart", "Apple nativo", "Multipiattaforma", "Architettura", "Comunicazione e dati", "Qualità e delivery", "Aggiuntive", "Sviluppo assistito da IA"],
    notes: ["Lavoro professionale: Swift, UIKit, Objective-C e Objective-C++. SwiftUI, SwiftData e Swift Concurrency provengono da progetti di portfolio.", "Firebase: integrazioni lato client in app Flutter. Il backend Cloud Functions in TypeScript è un progetto personale, non esperienza backend commerciale.", "Kotlin e Jetpack Compose sono lavoro di portfolio personale; la mia esperienza Android commerciale è Java nativo (AMVG) e Platform Channels Kotlin in Flutter. C++ e C# sono conoscenze di base, non i miei linguaggi principali. React e TypeScript sono progetti personali."],
    architecture: ["OOP", "SOLID", "MVVM", "Dependency injection", "Modularizzazione"],
    quality: ["Test unitari", "Test di widget", "Test UI", "Test di integrazione", "Fastlane", "Jenkins", "CI/CD"],
    ai: ["Cursor", "Codex", "Code review", "Generazione e verifica dei test"],
  },
  ar: {
    titles: ["Flutter وDart", "Apple الأصلي", "متعدد المنصات", "البنية المعمارية", "الاتصال والبيانات", "الجودة والتسليم", "مهارات إضافية", "التطوير بمساعدة الذكاء الاصطناعي"],
    notes: ["العمل المهني: Swift وUIKit وObjective-C وObjective-C++. أما SwiftUI وSwiftData وSwift Concurrency فمن مشاريع الملف الشخصي.", "Firebase: تكاملات جهة العميل في تطبيقات Flutter. أما خلفية Cloud Functions بـ TypeScript فمشروع شخصي وليست خبرة خلفية تجارية.", "Kotlin وJetpack Compose عمل شخصي ضمن الملف؛ وخبرتي التجارية في Android هي Java الأصلية (AMVG) وقنوات منصة Kotlin في Flutter. C++ وC# معرفة أساسية وليستا لغتيّ الرئيسيتين. React وTypeScript مشاريع شخصية."],
    architecture: ["OOP", "SOLID", "MVVM", "حقن التبعيات", "التقسيم إلى وحدات"],
    quality: ["اختبارات الوحدة", "اختبارات الودجت", "اختبارات الواجهة", "اختبارات التكامل", "Fastlane", "Jenkins", "CI/CD"],
    ai: ["Cursor", "Codex", "مراجعة الكود", "توليد الاختبارات والتحقق منها"],
  },
  ja: {
    titles: ["Flutter / Dart", "ネイティブ Apple", "クロスプラットフォーム", "アーキテクチャ", "通信とデータ", "品質とデリバリー", "その他", "AI 支援開発"],
    notes: ["実務：Swift、UIKit、Objective-C、Objective-C++。SwiftUI、SwiftData、Swift Concurrency はポートフォリオ作品によるものです。", "Firebase：Flutter アプリでのクライアント連携。TypeScript の Cloud Functions バックエンドは個人プロジェクトであり、商用のバックエンド経験ではありません。", "Kotlin と Jetpack Compose は個人ポートフォリオです。商用の Android 経験は AMVG でのネイティブ Java と、Flutter での Kotlin Platform Channel です。C++ と C# は基礎レベルで、主力言語ではありません。React と TypeScript は個人プロジェクトです。"],
    architecture: ["OOP", "SOLID", "MVVM", "依存性注入", "モジュール化"],
    quality: ["ユニットテスト", "ウィジェットテスト", "UI テスト", "統合テスト", "Fastlane", "Jenkins", "CI/CD"],
    ai: ["Cursor", "Codex", "コードレビュー", "テスト生成と検証"],
  },
  zh: {
    titles: ["Flutter 与 Dart", "原生 Apple", "跨平台", "架构", "通信与数据", "质量与交付", "其他", "AI 辅助开发"],
    notes: ["职业工作：Swift、UIKit、Objective-C 与 Objective-C++。SwiftUI、SwiftData 和 Swift Concurrency 来自作品集项目。", "Firebase：Flutter 应用中的客户端集成。TypeScript Cloud Functions 后端为个人项目，并非商业后端经验。", "Kotlin 与 Jetpack Compose 属于个人作品集；我的商业 Android 经验是 AMVG 的原生 Java 以及 Flutter 中的 Kotlin Platform Channel。C++ 与 C# 为基础水平，并非主力语言。React 与 TypeScript 为个人项目。"],
    architecture: ["OOP", "SOLID", "MVVM", "依赖注入", "模块化"],
    quality: ["单元测试", "Widget 测试", "UI 测试", "集成测试", "Fastlane", "Jenkins", "CI/CD"],
    ai: ["Cursor", "Codex", "代码评审", "测试生成与验证"],
  },
}

const order = ['flutter', 'apple', 'cross', 'architecture', 'data', 'quality', 'additional', 'ai'] as const

export function buildSkillGroups(locale: Locale): SkillGroup[] {
  const { titles, notes, architecture, quality, ai } = copy[locale]
  const items: Record<(typeof order)[number], string[]> = {
    flutter: shared.flutter,
    apple: shared.apple,
    cross: shared.cross,
    architecture,
    data: shared.data,
    quality,
    additional: shared.additional,
    ai,
  }
  const notesById: Partial<Record<(typeof order)[number], string>> = {
    apple: notes[0],
    data: notes[1],
    additional: notes[2],
  }
  return order.map((id, index) => ({
    id,
    title: titles[index],
    note: notesById[id] ?? '',
    items: items[id],
  }))
}
