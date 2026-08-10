import type { Locale } from "./config";

export type TranslationDict = {
  // 导航
  nav: {
    home: string;
    products: string;
    origin: string;
    rawMaterial: string;
    fabric: string;
    oem: string;
    factory: string;
    download: string;
    blog: string;
    contact: string;
    requestQuote: string;
  };
  // 首页 Hero
  hero: {
    title: string;
    subtitle: string;
    ctaQuote: string;
    ctaWhatsapp: string;
    badge1: string;
    badge2: string;
    badge3: string;
  };
  // 业务线
  businessLines: {
    title: string;
    raw: { title: string; desc: string; items: string[] };
    fabric: { title: string; desc: string; items: string[] };
    garment: { title: string; desc: string; items: string[] };
  };
  // 工厂实力
  strength: {
    title: string;
    items: { title: string; desc: string }[];
  };
  // 悬浮按钮
  floating: {
    whatsappLabel: string;
    wechatLabel: string;
    wechatQrTitle: string;
    wechatQrDesc: string;
    scanHint: string;
  };
  // Cookie
  cookie: {
    title: string;
    desc: string;
    accept: string;
    reject: string;
    settings: string;
    privacyLink: string;
  };
  // 询盘表单
  form: {
    title: string;
    fields: {
      company: string;
      contactName: string;
      email: string;
      phone: string;
      country: string;
      productType: string;
      quantity: string;
      specification: string;
      targetPrice: string;
      deliveryTime: string;
      message: string;
    };
    submit: string;
    submitting: string;
    successTitle: string;
    successDesc: string;
    errorRequired: string;
    privacy: string;
  };
  // Footer
  footer: {
    company: string;
    quickLinks: string;
    contact: string;
    legal: string;
    copyright: string;
    address: string;
  };
  // 共用
  common: {
    learnMore: string;
    viewAll: string;
    readMore: string;
    sendInquiry: string;
    moqNote: string;
    factoryDirect: string;
  };
};

export const translations: Record<Locale, TranslationDict> = {
  en: {
    nav: {
      home: "Home",
      products: "Products",
      origin: "Ordos Origin",
      rawMaterial: "Cashmere Fiber",
      fabric: "Cashmere Fabric",
      oem: "OEM/ODM Garment",
      factory: "Factory",
      download: "Downloads",
      blog: "Blog",
      contact: "Contact",
      requestQuote: "Request Quote",
    },
    hero: {
      title: "Source Premium Cashmere Direct from Ordos Factory",
      subtitle: "Inner Mongolia origin · White/Grey/Brown cashmere fiber · OEM sweater & coat manufacturing · MOQ 50pcs · Factory direct, no middleman",
      ctaQuote: "Request Bulk Quote",
      ctaWhatsapp: "WhatsApp Us",
      badge1: "20+ Years Factory",
      badge2: "Ordos Origin",
      badge3: "OEM/ODM Ready",
    },
    businessLines: {
      title: "Three Core B2B Lines",
      raw: {
        title: "Cashmere Raw Material",
        desc: "Dehaired cashmere fiber directly from our combing facility in Ordos",
        items: ["White Cashmere (白绒)", "Grey Cashmere (青绒)", "Brown Cashmere (紫绒)", "14.5μm – 16.5μm grades", "Sorted by micron & length"],
      },
      fabric: {
        title: "Cashmere Fabric",
        desc: "Worsted & woolen woven cashmere fabric for garment manufacturers",
        items: ["Worsted (精纺) — 100% cashmere, 200-300gsm", "Woolen (粗纺) — cashmere blend, 280-500gsm", "Custom weave & color", "Roll width 150cm / 180cm"],
      },
      garment: {
        title: "Cashmere Garment OEM/ODM",
        desc: "Custom knit & woven cashmere apparel manufacturing for global brands",
        items: ["Cashmere Sweater (羊绒衫)", "Cashmere Coat (羊绒大衣)", "Cashmere Skirt/Dress (羊绒裙)", "Your design → our factory"],
      },
    },
    strength: {
      title: "Why Source Direct from Dongxiao",
      items: [
        { title: "20+ Years Heritage", desc: "Founded 2003 in Ordos, Inner Mongolia — the original cashmere region" },
        { title: "Vertically Integrated", desc: "From raw fiber sorting to finished garment under one roof" },
        { title: "Own Pasture", desc: "Long-term contracts with Alashan & Ordos herder cooperatives" },
        { title: "Export to 30+ Countries", desc: "EU, USA, Japan, Korea, Russia — full export documentation" },
        { title: "Certifications", desc: "ISO 9001, OEKO-TEX Standard 100, BSCI audit ready" },
        { title: "R&D Team", desc: "In-house designers + Italian knit technicians for OEM projects" },
      ],
    },
    floating: {
      whatsappLabel: "WhatsApp",
      wechatLabel: "WeChat",
      wechatQrTitle: "Scan to add on WeChat",
      wechatQrDesc: "Scan QR with WeChat · Reply within 24h",
      scanHint: "Mobile: tap to open WeChat",
    },
    cookie: {
      title: "Cookie Notice",
      desc: "We use cookies to improve your experience and analyze traffic. By clicking Accept, you consent to our use of cookies. GDPR & ePrivacy compliant.",
      accept: "Accept All",
      reject: "Reject Non-Essential",
      settings: "Settings",
      privacyLink: "Privacy Policy",
    },
    form: {
      title: "Bulk Inquiry",
      fields: {
        company: "Company Name",
        contactName: "Contact Person",
        email: "Business Email",
        phone: "WhatsApp / Phone",
        country: "Country / Region",
        productType: "Product Type",
        quantity: "Estimated Quantity (MOQ 50pcs)",
        specification: "Specification (fiber grade, gsm, color, etc.)",
        targetPrice: "Target Price (USD/pc, optional)",
        deliveryTime: "Required Delivery Time",
        message: "Additional Requirements",
      },
      submit: "Send Inquiry",
      submitting: "Sending...",
      successTitle: "Inquiry Received",
      successDesc: "Our sales team will reply within 24 hours via email. For urgent matters, contact us on WhatsApp.",
      errorRequired: "Please fill all required fields",
      privacy: "By submitting, you agree to our Privacy Policy. We never share your data with third parties.",
    },
    footer: {
      company: "Company",
      quickLinks: "Quick Links",
      contact: "Contact",
      legal: "Legal",
      copyright: "© 2025 Dongxiao Cashmere. All rights reserved. Ordos, Inner Mongolia, China.",
      address: "Industrial Park, Dongsheng District, Ordos City, Inner Mongolia, China",
    },
    common: {
      learnMore: "Learn More",
      viewAll: "View All",
      readMore: "Read More",
      sendInquiry: "Send Inquiry",
      moqNote: "MOQ 50pcs · Sample available · OEM/ODM welcome",
      factoryDirect: "Factory Direct",
    },
  },
  de: {
    nav: {
      home: "Startseite",
      products: "Produkte",
      origin: "Ordos Herkunft",
      rawMaterial: "Kaschmirfaser",
      fabric: "Kaschmirstoff",
      oem: "OEM/ODM Bekleidung",
      factory: "Fabrik",
      download: "Downloads",
      blog: "Blog",
      contact: "Kontakt",
      requestQuote: "Anfrage",
    },
    hero: {
      title: "Premium-Kaschmir direkt aus der Ordos-Fabrik",
      subtitle: "Innere Mongolei · Weiß/Grau/Braun Kaschmirfaser · OEM Pullover & Mantel · MOQ 50 Stk · Fabrik direkt",
      ctaQuote: "Großhandelsangebot",
      ctaWhatsapp: "WhatsApp",
      badge1: "20+ Jahre Fabrik",
      badge2: "Ordos Herkunft",
      badge3: "OEM/ODM",
    },
    businessLines: {
      title: "Drei B2B-Kernbereiche",
      raw: {
        title: "Kaschmir-Rohstoff",
        desc: "Entkörnte Kaschmirfaser direkt aus unserer Kämmerei in Ordos",
        items: ["Weißes Kaschmir (白绒)", "Graues Kaschmir (青绒)", "Braunes Kaschmir (紫绒)", "14,5μm – 16,5μm", "Sortiert nach Micron & Länge"],
      },
      fabric: {
        title: "Kaschmir-Stoff",
        desc: "Kammgarn & Streichgarn Kaschmirstoff für Bekleidungshersteller",
        items: ["Kammgarn (精纺) — 100% Kaschmir, 200-300g/m²", "Streichgarn (粗纺) — Kaschmir-Mischung, 280-500g/m²", "Individuelles Gewebe & Farbe", "Rollenbreite 150cm / 180cm"],
      },
      garment: {
        title: "Kaschmir-Bekleidung OEM/ODM",
        desc: "Maßgeschneiderte Strick- & Webwaren für globale Marken",
        items: ["Kaschmir Pullover (羊绒衫)", "Kaschmir Mantel (羊绒大衣)", "Kaschmir Rock/Kleid (羊绒裙)", "Ihr Design → unsere Fabrik"],
      },
    },
    strength: {
      title: "Warum direkt von Dongxiao",
      items: [
        { title: "20+ Jahre Tradition", desc: "Gegründet 2003 in Ordos, Innere Mongolei" },
        { title: "Vertikal integriert", desc: "Von Fasersortierung bis Fertigware unter einem Dach" },
        { title: "Eigene Weiden", desc: "Langfristige Verträge mit Alashan & Ordos Hirten" },
        { title: "Export in 30+ Länder", desc: "EU, USA, Japan, Korea, Russland — komplette Exportdokumente" },
        { title: "Zertifizierungen", desc: "ISO 9001, OEKO-TEX Standard 100, BSCI" },
        { title: "F&E Team", desc: "Eigene Designer + italienische Strickspezialisten" },
      ],
    },
    floating: {
      whatsappLabel: "WhatsApp",
      wechatLabel: "WeChat",
      wechatQrTitle: "WeChat scannen",
      wechatQrDesc: "QR mit WeChat scannen · Antwort innerhalb 24h",
      scanHint: "Mobil: antippen um WeChat zu öffnen",
    },
    cookie: {
      title: "Cookie-Hinweis",
      desc: "Wir verwenden Cookies zur Verbesserung der Nutzererfahrung und zur Analyse des Datenverkehrs. Mit Klick auf Akzeptieren stimmen Sie zu. DSGVO-konform.",
      accept: "Alle akzeptieren",
      reject: "Nur essenzielle",
      settings: "Einstellungen",
      privacyLink: "Datenschutz",
    },
    form: {
      title: "Großhandelsanfrage",
      fields: {
        company: "Firmenname",
        contactName: "Ansprechpartner",
        email: "Geschäfts-E-Mail",
        phone: "WhatsApp / Telefon",
        country: "Land / Region",
        productType: "Produktart",
        quantity: "Geschätzte Menge (MOQ 50 Stk)",
        specification: "Spezifikation (Faser, g/m², Farbe)",
        targetPrice: "Zielpreis (USD/Stk, optional)",
        deliveryTime: "Gewünschte Lieferzeit",
        message: "Zusätzliche Anforderungen",
      },
      submit: "Anfrage senden",
      submitting: "Wird gesendet...",
      successTitle: "Anfrage erhalten",
      successDesc: "Unser Vertriebsteam antwortet innerhalb von 24 Stunden per E-Mail.",
      errorRequired: "Bitte alle Pflichtfelder ausfüllen",
      privacy: "Mit dem Absenden stimmen Sie unserer Datenschutzerklärung zu.",
    },
    footer: {
      company: "Unternehmen",
      quickLinks: "Schnelllinks",
      contact: "Kontakt",
      legal: "Rechtliches",
      copyright: "© 2025 Dongxiao Cashmere. Alle Rechte vorbehalten. Ordos, Innere Mongolei, China.",
      address: "Industriepark, Dongsheng, Ordos, Innere Mongolei, China",
    },
    common: {
      learnMore: "Mehr erfahren",
      viewAll: "Alle anzeigen",
      readMore: "Weiterlesen",
      sendInquiry: "Anfrage senden",
      moqNote: "MOQ 50 Stk · Muster verfügbar · OEM/ODM willkommen",
      factoryDirect: "Fabrik direkt",
    },
  },
  fr: {
    nav: {
      home: "Accueil",
      products: "Produits",
      origin: "Origine Ordos",
      rawMaterial: "Fibre Cachemire",
      fabric: "Tissu Cachemire",
      oem: "Vêtements OEM/ODM",
      factory: "Usine",
      download: "Téléchargements",
      blog: "Blog",
      contact: "Contact",
      requestQuote: "Demander un devis",
    },
    hero: {
      title: "Cachemire Premium Direct Usine d'Ordos",
      subtitle: "Mongolie Intérieure · Fibre cachemire blanc/gris/brun · OEM pull & manteau · MOQ 50 pièces · Usine directe",
      ctaQuote: "Devis de gros",
      ctaWhatsapp: "WhatsApp",
      badge1: "20+ ans d'usine",
      badge2: "Origine Ordos",
      badge3: "OEM/ODM",
    },
    businessLines: {
      title: "Trois lignes B2B",
      raw: {
        title: "Matière Première Cachemire",
        desc: "Fibre de cachemire démêlée directement de notre peignage à Ordos",
        items: ["Cachemire blanc (白绒)", "Cachemire gris (青绒)", "Cachemire brun (紫绒)", "14,5μm – 16,5μm", "Trié par micron et longueur"],
      },
      fabric: {
        title: "Tissu Cachemire",
        desc: "Tissu peigné et cardé pour fabricants de vêtements",
        items: ["Peigné (精纺) — 100% cachemire, 200-300g/m²", "Cardé (粗纺) — mélange cachemire, 280-500g/m²", "Tissage et couleur personnalisés", "Largeur rouleau 150cm / 180cm"],
      },
      garment: {
        title: "Vêtements Cachemire OEM/ODM",
        desc: "Fabrication sur mesure pour marques internationales",
        items: ["Pull cachemire (羊绒衫)", "Manteau cachemire (羊绒大衣)", "Jupe/Robe cachemire (羊绒裙)", "Votre design → notre usine"],
      },
    },
    strength: {
      title: "Pourquoi Dongxiao",
      items: [
        { title: "20+ ans d'héritage", desc: "Fondée en 2003 à Ordos, Mongolie Intérieure" },
        { title: "Intégration verticale", desc: "De la fibre au produit fini sous le même toit" },
        { title: "Propres pâturages", desc: "Contrats long terme avec les coopératives d'Alashan et Ordos" },
        { title: "Export vers 30+ pays", desc: "UE, USA, Japon, Corée, Russie" },
        { title: "Certifications", desc: "ISO 9001, OEKO-TEX Standard 100, BSCI" },
        { title: "Équipe R&D", desc: "Designers internes + techniciens italiens" },
      ],
    },
    floating: {
      whatsappLabel: "WhatsApp",
      wechatLabel: "WeChat",
      wechatQrTitle: "Scanner pour ajouter sur WeChat",
      wechatQrDesc: "Scanner QR avec WeChat · Réponse sous 24h",
      scanHint: "Mobile : toucher pour ouvrir WeChat",
    },
    cookie: {
      title: "Avis de cookies",
      desc: "Nous utilisons des cookies pour améliorer votre expérience. Conforme RGPD.",
      accept: "Tout accepter",
      reject: "Essentiels uniquement",
      settings: "Paramètres",
      privacyLink: "Confidentialité",
    },
    form: {
      title: "Demande de gros",
      fields: {
        company: "Nom de l'entreprise",
        contactName: "Personne de contact",
        email: "Email professionnel",
        phone: "WhatsApp / Téléphone",
        country: "Pays / Région",
        productType: "Type de produit",
        quantity: "Quantité estimée (MOQ 50 pièces)",
        specification: "Spécification (fibre, g/m², couleur)",
        targetPrice: "Prix cible (USD/pièce, optionnel)",
        deliveryTime: "Délai de livraison souhaité",
        message: "Exigences supplémentaires",
      },
      submit: "Envoyer la demande",
      submitting: "Envoi...",
      successTitle: "Demande reçue",
      successDesc: "Notre équipe commerciale répondra sous 24 heures.",
      errorRequired: "Veuillez remplir tous les champs obligatoires",
      privacy: "En soumettant, vous acceptez notre politique de confidentialité.",
    },
    footer: {
      company: "Entreprise",
      quickLinks: "Liens rapides",
      contact: "Contact",
      legal: "Mentions légales",
      copyright: "© 2025 Dongxiao Cachemire. Tous droits réservés. Ordos, Mongolie Intérieure, Chine.",
      address: "Parc industriel, district de Dongsheng, Ordos, Mongolie Intérieure, Chine",
    },
    common: {
      learnMore: "En savoir plus",
      viewAll: "Voir tout",
      readMore: "Lire plus",
      sendInquiry: "Envoyer demande",
      moqNote: "MOQ 50 pièces · Échantillon disponible · OEM/ODM bienvenue",
      factoryDirect: "Usine directe",
    },
  },
  jp: {
    nav: {
      home: "ホーム",
      products: "製品",
      origin: "オルドス産地",
      rawMaterial: "カシミア原毛",
      fabric: "カシミア生地",
      oem: "OEM/ODM 製品",
      factory: "工場",
      download: "資料",
      blog: "ブログ",
      contact: "お問い合わせ",
      requestQuote: "見積依頼",
    },
    hero: {
      title: "オルドス工場直送プレミアムカシミア",
      subtitle: "内モンゴル · 白/青/紫カシミア繊維 · OEM セーター・コート · MOQ 50枚 · 工場直送",
      ctaQuote: "大口見積依頼",
      ctaWhatsapp: "WhatsApp",
      badge1: "20年以上の実績",
      badge2: "オルドス産地",
      badge3: "OEM/ODM対応",
    },
    businessLines: {
      title: "3つの B2B 主力事業",
      raw: {
        title: "カシミア原料",
        desc: "オルドス梳毛工場から直接の脱梳カシミア繊維",
        items: ["白カシミア (白绒)", "青カシミア (青绒)", "紫カシミア (紫绒)", "14.5μm – 16.5μm", "細度・長さ選別済み"],
      },
      fabric: {
        title: "カシミア生地",
        desc: "梳毛・紡毛カシミア生地（衣料メーカー向け）",
        items: ["梳毛 (精纺) — 100% カシミア、200-300g/m²", "紡毛 (粗纺) — カシミア混紡、280-500g/m²", "カスタム織・染色", "生地幅 150cm / 180cm"],
      },
      garment: {
        title: "カシミア製品 OEM/ODM",
        desc: "グローバルブランド向けカスタムニット・織物製造",
        items: ["カシミアセーター (羊绒衫)", "カシミアコート (羊绒大衣)", "カシミアスカート/ドレス (羊绒裙)", "あなたのデザイン → 私たちの工場"],
      },
    },
    strength: {
      title: "東霄を選ぶ理由",
      items: [
        { title: "20年以上の実績", desc: "2003年内モンゴル・オルドス創業" },
        { title: "垂直統合", desc: "原料選別から完成品まで一貫生産" },
        { title: "自社牧場", desc: "阿拉善・オルドス牧畜合作社との長期契約" },
        { title: "30カ国以上輸出", desc: "EU・米国・日本・韓国・ロシア、完全通関書類" },
        { title: "認証", desc: "ISO 9001、OEKO-TEX Standard 100、BSCI" },
        { title: "研究開発", desc: "社内デザイナー + イタリアニットの技術" },
      ],
    },
    floating: {
      whatsappLabel: "WhatsApp",
      wechatLabel: "WeChat",
      wechatQrTitle: "WeChat で追加",
      wechatQrDesc: "WeChat で QR をスキャン · 24時間以内に返信",
      scanHint: "モバイル：タップで WeChat を開く",
    },
    cookie: {
      title: "Cookie について",
      desc: "サービス改善のため Cookie を使用しています。GDPR 準拠。",
      accept: "すべて許可",
      reject: "必須のみ",
      settings: "設定",
      privacyLink: "プライバシー",
    },
    form: {
      title: "大口引合",
      fields: {
        company: "会社名",
        contactName: "ご担当者",
        email: "ビジネスメール",
        phone: "WhatsApp / 電話",
        country: "国 / 地域",
        productType: "製品タイプ",
        quantity: "数量目安 (MOQ 50枚)",
        specification: "仕様（繊維、g/m²、色など）",
        targetPrice: "目標価格（USD/枚、任意）",
        deliveryTime: "希望納期",
        message: "その他ご要望",
      },
      submit: "送信",
      submitting: "送信中...",
      successTitle: "引合を受領",
      successDesc: "24時間以内にメールで返信いたします。",
      errorRequired: "必須項目を入力してください",
      privacy: "送信によりプライバシーポリシーに同意したものと見なされます。",
    },
    footer: {
      company: "会社",
      quickLinks: "リンク",
      contact: "お問い合わせ",
      legal: "法的情報",
      copyright: "© 2025 東霄カシミヤ 無断複製禁止 内モンゴル・オルドス",
      address: "内モンゴル自治区オルドス市東勝区工業団地",
    },
    common: {
      learnMore: "詳細",
      viewAll: "すべて見る",
      readMore: "続きを読む",
      sendInquiry: "引合送信",
      moqNote: "MOQ 50枚 · サンプル可 · OEM/ODM 歓迎",
      factoryDirect: "工場直送",
    },
  },
  kr: {
    nav: {
      home: "홈",
      products: "제품",
      origin: "어얼더스 원산지",
      rawMaterial: "캐시미어 원사",
      fabric: "캐시미어 원단",
      oem: "OEM/ODM 의류",
      factory: "공장",
      download: "자료",
      blog: "블로그",
      contact: "문의",
      requestQuote: "견적 요청",
    },
    hero: {
      title: "어얼더스 공장 직송 프리미엄 캐시미어",
      subtitle: "내몽골 · 백/청/자 캐시미어 섬유 · OEM 스웨터·코트 · MOQ 50개 · 공장 직송",
      ctaQuote: "대량 견적",
      ctaWhatsapp: "WhatsApp",
      badge1: "20년 이상 공장",
      badge2: "어얼더스 원산지",
      badge3: "OEM/ODM 가능",
    },
    businessLines: {
      title: "3대 B2B 사업",
      raw: {
        title: "캐시미어 원료",
        desc: "어얼더스 방적공장에서 직접 공급하는 탈수 캐시미어 섬유",
        items: ["백캐시미어 (白绒)", "청캐시미어 (青绒)", "자캐시미어 (紫绒)", "14.5μm – 16.5μm", "섬도·길이 선별"],
      },
      fabric: {
        title: "캐시미어 원단",
        desc: "소모·방모 캐시미어 원단 (의류 제조사용)",
        items: ["소모 (精纺) — 100% 캐시미어, 200-300g/m²", "방모 (粗纺) — 캐시미어 혼방, 280-500g/m²", "맞춤 제직·염색", "원단 폭 150cm / 180cm"],
      },
      garment: {
        title: "캐시미어 의류 OEM/ODM",
        desc: "글로벌 브랜드용 맞춤 니트·제직 의류 제조",
        items: ["캐시미어 스웨터 (羊绒衫)", "캐시미어 코트 (羊绒大衣)", "캐시미어 스커트/드레스 (羊绒裙)", "귀사 디자인 → 당사 공장"],
      },
    },
    strength: {
      title: "동쇼를 선택하는 이유",
      items: [
        { title: "20년 업력", desc: "2003년 내몽골 어얼더스 창업" },
        { title: "수직 계열화", desc: "섬유 선별부터 완제품까지 일관 생산" },
        { title: "자체 목장", desc: "알라산·어얼더스 목축 합작사 장기 계약" },
        { title: "30개국 수출", desc: "EU·미국·일본·한국·러시아, 완전 통관 서류" },
        { title: "인증", desc: "ISO 9001, OEKO-TEX Standard 100, BSCI" },
        { title: "R&D", desc: "전담 디자이너 + 이탈리아 니트 기술" },
      ],
    },
    floating: {
      whatsappLabel: "WhatsApp",
      wechatLabel: "WeChat",
      wechatQrTitle: "WeChat으로 추가",
      wechatQrDesc: "WeChat으로 QR 스캔 · 24시간 내 회신",
      scanHint: "모바일: 탭하여 WeChat 열기",
    },
    cookie: {
      title: "쿠키 안내",
      desc: "서비스 개선을 위해 쿠키를 사용합니다. GDPR 준수.",
      accept: "모두 허용",
      reject: "필수만",
      settings: "설정",
      privacyLink: "개인정보 처리방침",
    },
    form: {
      title: "대량 문의",
      fields: {
        company: "회사명",
        contactName: "담당자",
        email: "업무용 이메일",
        phone: "WhatsApp / 전화",
        country: "국가 / 지역",
        productType: "제품 유형",
        quantity: "예상 수량 (MOQ 50개)",
        specification: "사양 (섬유, g/m², 색상 등)",
        targetPrice: "목표 가격 (USD/개, 선택)",
        deliveryTime: "희망 납기",
        message: "기타 요구사항",
      },
      submit: "문의 보내기",
      submitting: "전송 중...",
      successTitle: "문의 접수",
      successDesc: "24시간 내 이메일로 회신드리겠습니다.",
      errorRequired: "필수 항목을 입력해 주세요",
      privacy: "제출 시 개인정보 처리방침에 동의한 것으로 간주됩니다.",
    },
    footer: {
      company: "회사",
      quickLinks: "바로가기",
      contact: "문의",
      legal: "법적 고지",
      copyright: "© 2025 동쇼 캐시미어 모든 권리 보유 내몽골 어얼더스",
      address: "내몽골 자치구 어얼더스시 동승구 산업단지",
    },
    common: {
      learnMore: "자세히",
      viewAll: "전체 보기",
      readMore: "더 읽기",
      sendInquiry: "문의 보내기",
      moqNote: "MOQ 50개 · 샘플 가능 · OEM/ODM 환영",
      factoryDirect: "공장 직송",
    },
  },
  cn: {
    nav: {
      home: "首页",
      products: "产品目录",
      origin: "鄂尔多斯产地",
      rawMaterial: "羊绒原料",
      fabric: "羊绒面料",
      oem: "OEM/ODM 代工",
      factory: "工厂实力",
      download: "资料下载",
      blog: "资讯博客",
      contact: "联系我们",
      requestQuote: "立即询价",
    },
    hero: {
      title: "鄂尔多斯源头工厂直供 · 优质羊绒",
      subtitle: "内蒙古鄂尔多斯 · 白绒/青绒/紫绒原料 · 精纺/粗纺面料 · 羊绒大衣/衫/裙 OEM 代工 · MOQ 50件起 · 源头工厂，无中间商",
      ctaQuote: "立即询价",
      ctaWhatsapp: "WhatsApp 联系",
      badge1: "20+ 年源头工厂",
      badge2: "鄂尔多斯产地",
      badge3: "OEM/ODM 一站式",
    },
    businessLines: {
      title: "三大 B2B 核心业务",
      raw: {
        title: "羊绒原料",
        desc: "鄂尔多斯自有分梳厂直供白/青/紫山羊绒",
        items: ["白绒（白绒）", "青绒（青绒）", "紫绒（紫绒）", "14.5μm – 16.5μm 细度", "按细度/长度分选"],
      },
      fabric: {
        title: "羊绒面料",
        desc: "精纺/粗纺羊绒面料，专供服装成衣厂",
        items: ["精纺 — 100% 羊绒，200-300g/m²", "粗纺 — 羊绒混纺，280-500g/m²", "支持定制织造·染色", "幅宽 150cm / 180cm"],
      },
      garment: {
        title: "羊绒成衣 OEM/ODM",
        desc: "全球品牌羊绒服装定制代工",
        items: ["羊绒衫（圆领/高领/开衫）", "羊绒大衣（双面呢/单面）", "羊绒裙/连衣裙", "来图/来样 → 我们生产"],
      },
    },
    strength: {
      title: "为什么选择东霄",
      items: [
        { title: "20+ 年源头工厂", desc: "2003 年创立于内蒙古鄂尔多斯东胜区" },
        { title: "全产业链一体化", desc: "从原绒分梳到成衣缝制一厂完成" },
        { title: "自有牧场", desc: "与阿拉善·鄂尔多斯牧民合作社长期合作" },
        { title: "出口 30+ 国", desc: "欧盟、美国、日本、韩国、俄罗斯全套出口单据" },
        { title: "资质认证", desc: "ISO 9001、OEKO-TEX Standard 100、BSCI 验厂" },
        { title: "研发团队", desc: "自有设计师 + 意大利针织工艺师" },
      ],
    },
    floating: {
      whatsappLabel: "WhatsApp",
      wechatLabel: "微信",
      wechatQrTitle: "扫码加微信",
      wechatQrDesc: "微信扫码添加 · 24 小时内回复",
      scanHint: "移动端：点击唤起微信",
    },
    cookie: {
      title: "Cookie 通知",
      desc: "我们使用 Cookie 优化您的浏览体验并分析流量。GDPR 合规。",
      accept: "全部接受",
      reject: "仅必要",
      settings: "设置",
      privacyLink: "隐私政策",
    },
    form: {
      title: "批量询价",
      fields: {
        company: "公司名称",
        contactName: "联系人",
        email: "商务邮箱",
        phone: "微信/WhatsApp/电话",
        country: "国家 / 地区",
        productType: "产品类型",
        quantity: "预计数量（MOQ 50件）",
        specification: "规格（细度、克重、颜色等）",
        targetPrice: "目标价格（USD/件，选填）",
        deliveryTime: "期望交期",
        message: "其他要求",
      },
      submit: "提交询价",
      submitting: "提交中...",
      successTitle: "已收到您的询价",
      successDesc: "我们的销售团队会在 24 小时内通过邮件回复您。紧急事宜请 WhatsApp 联系。",
      errorRequired: "请填写所有必填项",
      privacy: "提交即表示您同意我们的隐私政策。我们绝不向第三方分享您的数据。",
    },
    footer: {
      company: "公司",
      quickLinks: "快速链接",
      contact: "联系方式",
      legal: "法律",
      copyright: "© 2025 东霄羊绒 版权所有 内蒙古鄂尔多斯",
      address: "内蒙古自治区鄂尔多斯市东胜区工业园区",
    },
    common: {
      learnMore: "了解更多",
      viewAll: "查看全部",
      readMore: "阅读更多",
      sendInquiry: "发送询价",
      moqNote: "MOQ 50件起 · 支持打样 · 欢迎 OEM/ODM",
      factoryDirect: "源头工厂",
    },
  },
};

export function getTranslation(locale: string): TranslationDict {
  if (locale in translations) return translations[locale as Locale];
  return translations.en; // fallback
}