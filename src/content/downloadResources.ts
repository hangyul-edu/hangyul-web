/**
 * 무료 학습 자료(PDF) 레지스트리 — 순수 데이터
 *
 * 대표(canonical) 주소: https://www.talkhangyul.com/<UI 언어>/resources/<pageSlug>
 *   예) /en/resources/100-everyday-korean-sentences-ep01
 * 기존 마케팅 링크 /download?resource=<edition slug>&lang=<UI 언어> 는 프록시가
 * 위 대표 주소로 301 리다이렉트합니다 (utm_* 등은 유지). src/lib/downloadSmartLink.ts
 *
 * 대표 주소는 가족(family) 하나에 화면 언어별로 하나씩입니다. 화면 언어로 쓰인 판이
 * 가족에 있으면 그 판을, 없으면 defaultEdition(지금은 모두 영어판)을 보여줍니다.
 *
 * 두 가지 언어 개념을 구분합니다.
 *  - 판(edition) 언어: PDF 자체가 쓰인 언어. 판마다 slug·PDF·미리보기가 따로 있습니다.
 *  - UI 언어(lang): 다운로드 페이지 화면 언어. 사이트 32개 로케일 어느 것이든 됩니다.
 *    UI 언어를 바꿔도 PDF 언어는 바뀌지 않으며, 같은 가족(family)에 그 언어의 판이
 *    실제로 있을 때만 그 판을 보여줍니다. (판을 지어내지 않습니다.)
 *
 * 이 파일은 프록시(src/lib/downloadSmartLink.ts)에서도 import 하므로 이미지 등
 * 에셋을 import 하지 않습니다. 이미지는 src/content/downloadResourceAssets.ts에 있습니다.
 *
 * ─ 새 판 추가 (예: EP01 일본어판) ─────────────────────────────────────────
 *   1. PDF를 src/assets/downloads/ 에 넣습니다.
 *   2. 미리보기 이미지 생성:
 *        npx tsx scripts/generate-resource-previews.ts <PDF> <slug> <본문 페이지> <복습 페이지>
 *      (EP01: 3 21, EP02: 3 10 — 1장 본문 + A–D 네 문제가 다 보이는 챕터 복습,
 *       500단어 EP01: 4 65 — 1장 단어 본문 + 빠른 참고표·체크리스트,
 *       EP03: 3 14 — 1장 문장·대화 본문 + 2장 끝 문장과 A–D 챕터 복습,
 *       1,000단어 EP02: 4 12 — 1장 단어 본문 + 2장 끝 단어와 A–C 챕터 복습,
 *       TOPIK Level 1–6: 5 8 — 1유닛 단어 본문 + 1유닛 A–E 복습·셀프 체크,
 *       Korean Real Life EP01–10: 3 9 — 1장 문장·대화 본문 + 1장 끝 문장과 챕터 복습)
 *   3. 아래 가족의 editions에 판을 추가하고, downloadResourceAssets.ts에 이미지를 등록합니다.
 *   4. messages/*.json 의 ResourceDownload.resources.<messagesKey> 에 판 문구를,
 *      (description, topics, coverAlt, previews, seoTitle, seoDescription,
 *       선택: youtubeCta, editionNotice — 판 언어 안내를 이 자료에 맞게 바꿀 때,
 *             title — 같은 형식 안에서 에피소드마다 제목이 다를 때 (형식 제목 대신 씀),
 *             subtitle — 같은 형식 안에서 판을 구분하는 제목 아래 부제(예: TOPIK 레벨),
 *             closingTitle — 마무리 제목을 판마다 다르게 할 때)
 *      형식 문구의 선택 키: statChapters(챕터 대신 "유닛" 등), whatsInsideIntro, editionNotice, closingBody
 *      (처음 쓰는 판 언어라면) ResourceDownload.editionLanguages.<언어> 에 판 이름을 추가합니다.
 *      제목·What's inside 등 형식 공통 문구는 ResourceDownload.formats.<formatMessagesKey> 에 있습니다.
 *      npm run validate:i18n 이 32개 로케일 누락을 잡아 줍니다.
 *   페이지·PDF 경로·언어 선택기·메타데이터·hreflang·sitemap은 자동으로 생깁니다.
 * ─ 새 가족 추가 (예: EP03) ─ 위와 같고, DOWNLOAD_RESOURCE_FAMILIES에 가족을 추가합니다.
 *   pageSlug(검색용 대표 주소)는 한 번 공개하면 바꾸지 않습니다. contentUpdatedAt은
 *   PDF·페이지 내용이 실제로 바뀐 날짜로만 올립니다 (sitemap lastmod).
 *   같은 형식의 가이드라면 formatMessagesKey를 재사용해 공통 문구를 다시 번역하지 않습니다.
 *
 * pageCount는 실제 내려받는 PDF의 물리 페이지 수(pdfinfo의 Pages)입니다.
 * 본문에 인쇄된 쪽 번호(2–42)가 아니라 표지·뒷표지까지 포함한 값을 모든 판에 똑같이 씁니다.
 */

export type ResourceFeatureIcon =
  | "words"
  | "sentences"
  | "conversation"
  | "romanization"
  | "review"
  /** 기출 문제 분석 (우선순위 표시·출제 경향·빈도 색인) */
  | "exam";

export type ResourceEdition = {
  /** URL slug (?resource=<slug>). 소문자·숫자·하이픈만 사용합니다. */
  slug: string;
  /** PDF가 쓰인 언어 (사이트 로케일 코드, 예: "en") */
  language: string;
  /** messages/*.json 의 ResourceDownload.resources.<messagesKey> */
  messagesKey: string;
  /** src/assets/downloads/ 아래 원본 파일 이름 */
  file: string;
  /** 사용자가 받게 되는 파일 이름 */
  downloadFileName: string;
  pageCount: number;
};

export type ResourceFamily = {
  id: string;
  /**
   * 대표 주소의 마지막 부분 (/<UI 언어>/resources/<pageSlug>).
   * 사람이 읽을 수 있는 영어 소문자·하이픈만 쓰고, 공개 후에는 바꾸지 않습니다.
   */
  pageSlug: string;
  /** 화면 언어로 쓰인 판이 없을 때 보여줄 판의 언어 (editions의 키) */
  defaultEdition: string;
  /**
   * PDF·페이지 내용이 마지막으로 실제로 바뀐 날짜 (YYYY-MM-DD, git 기록 기준).
   * sitemap lastmod에 씁니다. 빌드 날짜로 대신하지 않습니다.
   */
  contentUpdatedAt: string;
  /**
   * messages/*.json 의 ResourceDownload.formats.<formatMessagesKey>
   * 같은 구성(형식)의 학습 가이드가 함께 쓰는 화면 문구(제목·What's inside 등).
   * 에피소드마다 다른 문구는 판의 messagesKey 쪽에 둡니다.
   */
  formatMessagesKey: string;
  /** 고유명사라 번역하지 않습니다. */
  series?: string;
  episode?: string;
  /**
   * YouTube 버튼 상태. 공유 컴포넌트에 하드코딩하지 않고 여기서만 정합니다.
   *  - available: 버튼이 영상(url)을 새 탭으로 엽니다.
   *  - comingSoon: 아직 연결된 영상이 없습니다. 버튼은 그대로 보이고, 누르면
   *    "곧 공개됩니다" 안내 모달(common.youtubeComingSoon)을 엽니다. 다른 영상으로 대신 연결하지 않습니다.
   * 버튼 문구는 판 문구에 youtubeCta가 있으면 그것(예: "Watch EP.01 on YouTube"),
   * 없으면 일반 문구(common.youtubeCta, "Watch on YouTube")를 씁니다.
   */
  youtube: { status: "available"; url: string } | { status: "comingSoon" };
  /**
   * 모든 판에 공통인 사실 (판마다 다른 페이지 수는 판에 둡니다).
   * itemCount는 가이드의 학습 단위 수(문장 100개, 단어 500개…)이고,
   * 그 단위의 이름은 형식 문구 formats.<formatMessagesKey>.statItems 에 있습니다.
   */
  itemCount?: number;
  chapterCount?: number;
  /**
   * "What's inside" 항목 (아이콘 + formats.<formatMessagesKey>.features.<icon>).
   * 형식 문구에 body가 없는 항목은 판 문구의 topics(에피소드마다 다른 주제)를 본문으로 씁니다.
   */
  features: ResourceFeatureIcon[];
  format: "PDF";
  /** 판 언어 → 판. 실제로 존재하는 PDF만 등록합니다. */
  editions: Record<string, ResourceEdition>;
};

export const DOWNLOAD_RESOURCE_FAMILIES = [
  {
    id: "ep01-study-guide",
    pageSlug: "100-everyday-korean-sentences-ep01",
    defaultEdition: "en",
    contentUpdatedAt: "2026-11-02",
    formatMessagesKey: "everydaySentences",
    series: "Korean While You Sleep",
    episode: "EP01",
    youtube: {
      status: "available",
      url: "https://www.youtube.com/watch?v=HGa7xurxL5c",
    },
    itemCount: 100,
    chapterCount: 10,
    features: ["sentences", "conversation", "romanization", "review"],
    format: "PDF",
    editions: {
      en: {
        slug: "ep01-en-study-guide",
        language: "en",
        messagesKey: "ep01EnStudyGuide",
        file: "EP01_EN_Study_Guide.pdf",
        downloadFileName:
          "Hangyul_EP01_100_Everyday_Korean_Sentences_Study_Guide_EN.pdf",
        // 실제 PDF 페이지 수 (표지·뒷표지 포함, pdfinfo 기준)
        pageCount: 43,
      },
    },
  },
  {
    id: "ep02-study-guide",
    pageSlug: "100-everyday-korean-sentences-ep02",
    defaultEdition: "en",
    contentUpdatedAt: "2026-11-03",
    formatMessagesKey: "everydaySentences",
    series: "Korean While You Sleep",
    episode: "EP02",
    youtube: { status: "available", url: "https://youtu.be/eMv0Tsq08SQ" },
    itemCount: 100,
    chapterCount: 10,
    features: ["sentences", "conversation", "romanization", "review"],
    format: "PDF",
    editions: {
      en: {
        slug: "ep02-en-study-guide",
        language: "en",
        messagesKey: "ep02EnStudyGuide",
        file: "EP02_EN_Study_Guide.pdf",
        downloadFileName:
          "Hangyul_EP02_100_Everyday_Korean_Sentences_Study_Guide_EN.pdf",
        pageCount: 43,
      },
    },
  },
  {
    id: "ep03-study-guide",
    pageSlug: "500-real-korean-sentences-ep03",
    defaultEdition: "en",
    contentUpdatedAt: "2026-11-11",
    formatMessagesKey: "realSentences",
    series: "Korean While You Sleep",
    episode: "EP03",
    youtube: {
      status: "available",
      url: "https://www.youtube.com/watch?v=nzHYfXHrYMo",
    },
    // 001–500, 25개 챕터 × 20문장 (PDF 목차 기준)
    itemCount: 500,
    chapterCount: 25,
    features: ["sentences", "conversation", "romanization", "review"],
    format: "PDF",
    editions: {
      en: {
        slug: "ep03-en-study-guide",
        language: "en",
        messagesKey: "ep03EnStudyGuide",
        file: "EP03_EN_Study_Guide.pdf",
        downloadFileName:
          "Hangyul_EP03_500_Real_Korean_Sentences_Study_Guide_EN.pdf",
        // 실제 PDF 페이지 수 (표지·뒷표지 포함, pdfinfo 기준)
        pageCount: 178,
      },
    },
  },
  {
    id: "vocabulary-mastery-ep01",
    pageSlug: "500-essential-korean-words-ep01",
    defaultEdition: "en",
    contentUpdatedAt: "2026-11-05",
    formatMessagesKey: "essentialWords",
    series: "Korean Vocabulary Mastery",
    episode: "EP01",
    youtube: {
      status: "available",
      url: "https://www.youtube.com/watch?v=zl2JdibNnR4",
    },
    // 001–500, 20개 챕터 × 25단어 (PDF 목차·빠른 참고표 기준)
    itemCount: 500,
    chapterCount: 20,
    features: ["words", "sentences", "romanization", "review"],
    format: "PDF",
    editions: {
      en: {
        slug: "ep01-en-500-essential-korean-words-study-guide",
        language: "en",
        messagesKey: "ep01En500EssentialWords",
        file: "EP01_EN_500_Essential_Korean_Words_Study_Guide.pdf",
        downloadFileName:
          "Hangyul_EP01_500_Essential_Korean_Words_Study_Guide_EN.pdf",
        // 실제 PDF 페이지 수 (표지·뒷표지 포함, pdfinfo 기준)
        pageCount: 75,
      },
    },
  },
  {
    id: "vocabulary-mastery-ep02",
    pageSlug: "1000-korean-words-ep02",
    defaultEdition: "en",
    contentUpdatedAt: "2026-11-12",
    formatMessagesKey: "koreanWords1000",
    series: "Korean Vocabulary Mastery",
    episode: "EP02",
    youtube: {
      status: "available",
      url: "https://www.youtube.com/watch?v=f-NGJLw-o7g",
    },
    // 001–1000, 25개 챕터 × 40단어 (PDF 목차·빠른 참고표 기준)
    itemCount: 1000,
    chapterCount: 25,
    features: ["words", "sentences", "romanization", "review"],
    format: "PDF",
    editions: {
      en: {
        slug: "ep02-en-1000-korean-words-study-guide",
        language: "en",
        messagesKey: "ep02En1000KoreanWords",
        file: "EP02_EN_1000_Korean_Words_Study_Guide.pdf",
        downloadFileName: "Hangyul_EP02_1000_Korean_Words_Study_Guide_EN.pdf",
        // 실제 PDF 페이지 수 (표지·뒷표지 포함, pdfinfo 기준)
        pageCount: 146,
      },
    },
  },
  {
    // TOPIK Korean Words Level 1 · Essential Beginner (PDF 표지·메타데이터 기준)
    id: "topik-vocabulary-mastery-level-1",
    pageSlug: "topik-korean-words-level-1",
    defaultEdition: "en",
    contentUpdatedAt: "2026-11-24",
    formatMessagesKey: "topikWords",
    series: "TOPIK Vocabulary Mastery",
    episode: "Level 1",
    youtube: {
      status: "available",
      url: "https://www.youtube.com/watch?v=7e-6CLxoe64",
    },
    // 001–200, 8개 유닛 (PDF 목차·본문 단어 번호 기준)
    itemCount: 200,
    chapterCount: 8,
    features: ["words", "sentences", "exam", "review"],
    format: "PDF",
    editions: {
      en: {
        slug: "topik-l01-study-guide",
        language: "en",
        messagesKey: "topikL01En",
        file: "TOPIK_L01_Study_Guide.pdf",
        downloadFileName: "Hangyul_TOPIK_L01_Study_Guide_EN.pdf",
        // 실제 PDF 페이지 수 (표지·마지막 페이지 포함)
        pageCount: 51,
      },
    },
  },
  {
    // TOPIK Korean Words Level 2 · Practical Beginner (PDF 표지·메타데이터 기준)
    id: "topik-vocabulary-mastery-level-2",
    pageSlug: "topik-korean-words-level-2",
    defaultEdition: "en",
    contentUpdatedAt: "2026-11-24",
    formatMessagesKey: "topikWords",
    series: "TOPIK Vocabulary Mastery",
    episode: "Level 2",
    youtube: {
      status: "available",
      url: "https://www.youtube.com/watch?v=gZLwv97CbBk",
    },
    // 001–250, 10개 유닛 (PDF 목차·본문 단어 번호 기준)
    itemCount: 250,
    chapterCount: 10,
    features: ["words", "sentences", "exam", "review"],
    format: "PDF",
    editions: {
      en: {
        slug: "topik-l02-study-guide",
        language: "en",
        messagesKey: "topikL02En",
        file: "TOPIK_L02_Study_Guide.pdf",
        downloadFileName: "Hangyul_TOPIK_L02_Study_Guide_EN.pdf",
        // 실제 PDF 페이지 수 (표지·마지막 페이지 포함)
        pageCount: 58,
      },
    },
  },
  {
    // TOPIK Korean Words Level 3 · Lower-Intermediate (PDF 표지·메타데이터 기준)
    id: "topik-vocabulary-mastery-level-3",
    pageSlug: "topik-korean-words-level-3",
    defaultEdition: "en",
    contentUpdatedAt: "2026-11-24",
    formatMessagesKey: "topikWords",
    series: "TOPIK Vocabulary Mastery",
    episode: "Level 3",
    youtube: {
      status: "available",
      url: "https://www.youtube.com/watch?v=uyf7LzwVXfs",
    },
    // 001–300, 12개 유닛 (PDF 목차·본문 단어 번호 기준)
    itemCount: 300,
    chapterCount: 12,
    features: ["words", "sentences", "exam", "review"],
    format: "PDF",
    editions: {
      en: {
        slug: "topik-l03-study-guide",
        language: "en",
        messagesKey: "topikL03En",
        file: "TOPIK_L03_Study_Guide.pdf",
        downloadFileName: "Hangyul_TOPIK_L03_Study_Guide_EN.pdf",
        // 실제 PDF 페이지 수 (표지·마지막 페이지 포함)
        pageCount: 73,
      },
    },
  },
  {
    // TOPIK Korean Words Level 4 · Intermediate (PDF 표지·메타데이터 기준)
    id: "topik-vocabulary-mastery-level-4",
    pageSlug: "topik-korean-words-level-4",
    defaultEdition: "en",
    contentUpdatedAt: "2026-11-24",
    formatMessagesKey: "topikWords",
    series: "TOPIK Vocabulary Mastery",
    episode: "Level 4",
    youtube: {
      status: "available",
      url: "https://www.youtube.com/watch?v=fia4I10K5J8",
    },
    // 001–350, 14개 유닛 (PDF 목차·본문 단어 번호 기준)
    itemCount: 350,
    chapterCount: 14,
    features: ["words", "sentences", "exam", "review"],
    format: "PDF",
    editions: {
      en: {
        slug: "topik-l04-study-guide",
        language: "en",
        messagesKey: "topikL04En",
        file: "TOPIK_L04_Study_Guide.pdf",
        downloadFileName: "Hangyul_TOPIK_L04_Study_Guide_EN.pdf",
        // 실제 PDF 페이지 수 (표지·마지막 페이지 포함)
        pageCount: 85,
      },
    },
  },
  {
    // TOPIK Korean Words Level 5 · Upper-Intermediate (PDF 표지·메타데이터 기준)
    id: "topik-vocabulary-mastery-level-5",
    pageSlug: "topik-korean-words-level-5",
    defaultEdition: "en",
    contentUpdatedAt: "2026-11-24",
    formatMessagesKey: "topikWords",
    series: "TOPIK Vocabulary Mastery",
    episode: "Level 5",
    youtube: {
      status: "available",
      url: "https://www.youtube.com/watch?v=jUvmXGwJA78",
    },
    // 001–400, 16개 유닛 (PDF 목차·본문 단어 번호 기준)
    itemCount: 400,
    chapterCount: 16,
    features: ["words", "sentences", "exam", "review"],
    format: "PDF",
    editions: {
      en: {
        slug: "topik-l05-study-guide",
        language: "en",
        messagesKey: "topikL05En",
        file: "TOPIK_L05_Study_Guide.pdf",
        downloadFileName: "Hangyul_TOPIK_L05_Study_Guide_EN.pdf",
        // 실제 PDF 페이지 수 (표지·마지막 페이지 포함)
        pageCount: 95,
      },
    },
  },
  {
    // TOPIK Korean Words Level 6 · Advanced (PDF 표지·메타데이터 기준)
    id: "topik-vocabulary-mastery-level-6",
    pageSlug: "topik-korean-words-level-6",
    defaultEdition: "en",
    contentUpdatedAt: "2026-11-24",
    formatMessagesKey: "topikWords",
    series: "TOPIK Vocabulary Mastery",
    episode: "Level 6",
    youtube: {
      status: "available",
      url: "https://www.youtube.com/watch?v=ncsdAAP-oDE",
    },
    // 001–450, 18개 유닛 (PDF 목차·본문 단어 번호 기준)
    itemCount: 450,
    chapterCount: 18,
    features: ["words", "sentences", "exam", "review"],
    format: "PDF",
    editions: {
      en: {
        slug: "topik-l06-study-guide",
        language: "en",
        messagesKey: "topikL06En",
        file: "TOPIK_L06_Study_Guide.pdf",
        downloadFileName: "Hangyul_TOPIK_L06_Study_Guide_EN.pdf",
        // 실제 PDF 페이지 수 (표지·마지막 페이지 포함)
        pageCount: 108,
      },
    },
  },
  {
    // 150 Korean Lines You Hear in Every K-Drama (PDF 표지·메타데이터 기준)
    id: "korean-real-life-ep01",
    pageSlug: "150-k-drama-korean-lines-ep01",
    defaultEdition: "en",
    contentUpdatedAt: "2026-12-29",
    formatMessagesKey: "realLifeSentences",
    series: "Korean Real Life",
    episode: "EP01",
    youtube: {
      status: "available",
      url: "https://www.youtube.com/watch?v=cv1wShgSd7Q",
    },
    // 001–150, 6개 챕터 × 25문장 (PDF 목차 기준)
    itemCount: 150,
    chapterCount: 6,
    features: ["sentences", "conversation", "romanization", "review"],
    format: "PDF",
    editions: {
      en: {
        slug: "krl-ep01-en-study-guide",
        language: "en",
        messagesKey: "krlEp01En",
        file: "KRL_EP01_Study_Guide.pdf",
        downloadFileName: "Hangyul_Korean_Real_Life_EP01_Study_Guide_EN.pdf",
        // 실제 PDF 페이지 수 (표지·마지막 페이지 포함, pdfinfo 기준)
        pageCount: 52,
      },
    },
  },
  {
    // My Day in Korean: 150 Daily Routine Sentences (PDF 표지·메타데이터 기준)
    id: "korean-real-life-ep02",
    pageSlug: "my-day-in-korean-150-daily-routine-sentences-ep02",
    defaultEdition: "en",
    contentUpdatedAt: "2026-12-29",
    formatMessagesKey: "realLifeSentences",
    series: "Korean Real Life",
    episode: "EP02",
    youtube: {
      status: "available",
      url: "https://www.youtube.com/watch?v=1Nm_dy5Tx9Y",
    },
    // 001–150, 6개 챕터 × 25문장 (PDF 목차 기준)
    itemCount: 150,
    chapterCount: 6,
    features: ["sentences", "conversation", "romanization", "review"],
    format: "PDF",
    editions: {
      en: {
        slug: "krl-ep02-en-study-guide",
        language: "en",
        messagesKey: "krlEp02En",
        file: "KRL_EP02_Study_Guide.pdf",
        downloadFileName: "Hangyul_Korean_Real_Life_EP02_Study_Guide_EN.pdf",
        // 실제 PDF 페이지 수 (표지·마지막 페이지 포함, pdfinfo 기준)
        pageCount: 51,
      },
    },
  },
  {
    // K-Pop Fan Korean: 150 Phrases Every Fan Should Know (PDF 표지·메타데이터 기준)
    id: "korean-real-life-ep03",
    pageSlug: "k-pop-fan-korean-150-phrases-ep03",
    defaultEdition: "en",
    contentUpdatedAt: "2026-12-29",
    formatMessagesKey: "realLifeSentences",
    series: "Korean Real Life",
    episode: "EP03",
    // 아직 연결된 영상이 없습니다. 영상이 공개되면 available + url로 바꿉니다.
    youtube: { status: "comingSoon" },
    // 001–150, 6개 챕터 × 25문장 (PDF 목차 기준)
    itemCount: 150,
    chapterCount: 6,
    features: ["sentences", "conversation", "romanization", "review"],
    format: "PDF",
    editions: {
      en: {
        slug: "krl-ep03-en-study-guide",
        language: "en",
        messagesKey: "krlEp03En",
        file: "KRL_EP03_Study_Guide.pdf",
        downloadFileName: "Hangyul_Korean_Real_Life_EP03_Study_Guide_EN.pdf",
        // 실제 PDF 페이지 수 (표지·마지막 페이지 포함, pdfinfo 기준)
        pageCount: 51,
      },
    },
  },
  {
    // 150 Korean Phrases Koreans Say Every Single Day (PDF 표지·메타데이터 기준)
    id: "korean-real-life-ep04",
    pageSlug: "150-everyday-korean-phrases-ep04",
    defaultEdition: "en",
    contentUpdatedAt: "2026-12-29",
    formatMessagesKey: "realLifeSentences",
    series: "Korean Real Life",
    episode: "EP04",
    // 아직 연결된 영상이 없습니다. 영상이 공개되면 available + url로 바꿉니다.
    youtube: { status: "comingSoon" },
    // 001–150, 6개 챕터 × 25문장 (PDF 목차 기준)
    itemCount: 150,
    chapterCount: 6,
    features: ["sentences", "conversation", "romanization", "review"],
    format: "PDF",
    editions: {
      en: {
        slug: "krl-ep04-en-study-guide",
        language: "en",
        messagesKey: "krlEp04En",
        file: "KRL_EP04_Study_Guide.pdf",
        downloadFileName: "Hangyul_Korean_Real_Life_EP04_Study_Guide_EN.pdf",
        // 실제 PDF 페이지 수 (표지·마지막 페이지 포함, pdfinfo 기준)
        pageCount: 51,
      },
    },
  },
  {
    // Korea Travel Korean: 150 Phrases for Your First Trip (PDF 표지·메타데이터 기준)
    id: "korean-real-life-ep05",
    pageSlug: "korea-travel-korean-150-phrases-ep05",
    defaultEdition: "en",
    contentUpdatedAt: "2026-12-29",
    formatMessagesKey: "realLifeSentences",
    series: "Korean Real Life",
    episode: "EP05",
    // 아직 연결된 영상이 없습니다. 영상이 공개되면 available + url로 바꿉니다.
    youtube: { status: "comingSoon" },
    // 001–150, 6개 챕터 × 25문장 (PDF 목차 기준)
    itemCount: 150,
    chapterCount: 6,
    features: ["sentences", "conversation", "romanization", "review"],
    format: "PDF",
    editions: {
      en: {
        slug: "krl-ep05-en-study-guide",
        language: "en",
        messagesKey: "krlEp05En",
        file: "KRL_EP05_Study_Guide.pdf",
        downloadFileName: "Hangyul_Korean_Real_Life_EP05_Study_Guide_EN.pdf",
        // 실제 PDF 페이지 수 (표지·마지막 페이지 포함, pdfinfo 기준)
        pageCount: 52,
      },
    },
  },
  {
    // Slow Korean for Sleep: 150 Calm Sentences (PDF 표지·메타데이터 기준)
    id: "korean-real-life-ep06",
    pageSlug: "slow-korean-for-sleep-150-calm-sentences-ep06",
    defaultEdition: "en",
    contentUpdatedAt: "2026-12-29",
    formatMessagesKey: "realLifeSentences",
    series: "Korean Real Life",
    episode: "EP06",
    // 아직 연결된 영상이 없습니다. 영상이 공개되면 available + url로 바꿉니다.
    youtube: { status: "comingSoon" },
    // 001–150, 6개 챕터 × 25문장 (PDF 목차 기준)
    itemCount: 150,
    chapterCount: 6,
    features: ["sentences", "conversation", "romanization", "review"],
    format: "PDF",
    editions: {
      en: {
        slug: "krl-ep06-en-study-guide",
        language: "en",
        messagesKey: "krlEp06En",
        file: "KRL_EP06_Study_Guide.pdf",
        downloadFileName: "Hangyul_Korean_Real_Life_EP06_Study_Guide_EN.pdf",
        // 실제 PDF 페이지 수 (표지·마지막 페이지 포함, pdfinfo 기준)
        pageCount: 51,
      },
    },
  },
  {
    // K-Drama Romance Korean: 150 Love Lines (PDF 표지·메타데이터 기준)
    id: "korean-real-life-ep07",
    pageSlug: "k-drama-romance-korean-150-love-lines-ep07",
    defaultEdition: "en",
    contentUpdatedAt: "2026-12-29",
    formatMessagesKey: "realLifeSentences",
    series: "Korean Real Life",
    episode: "EP07",
    // 아직 연결된 영상이 없습니다. 영상이 공개되면 available + url로 바꿉니다.
    youtube: { status: "comingSoon" },
    // 001–150, 6개 챕터 × 25문장 (PDF 목차 기준)
    itemCount: 150,
    chapterCount: 6,
    features: ["sentences", "conversation", "romanization", "review"],
    format: "PDF",
    editions: {
      en: {
        slug: "krl-ep07-en-study-guide",
        language: "en",
        messagesKey: "krlEp07En",
        file: "KRL_EP07_Study_Guide.pdf",
        downloadFileName: "Hangyul_Korean_Real_Life_EP07_Study_Guide_EN.pdf",
        // 실제 PDF 페이지 수 (표지·마지막 페이지 포함, pdfinfo 기준)
        pageCount: 52,
      },
    },
  },
  {
    // Sound Like a Native: 150 Casual Korean Reactions (PDF 표지·메타데이터 기준)
    id: "korean-real-life-ep08",
    pageSlug: "150-casual-korean-reactions-ep08",
    defaultEdition: "en",
    contentUpdatedAt: "2026-12-29",
    formatMessagesKey: "realLifeSentences",
    series: "Korean Real Life",
    episode: "EP08",
    // 아직 연결된 영상이 없습니다. 영상이 공개되면 available + url로 바꿉니다.
    youtube: { status: "comingSoon" },
    // 001–150, 6개 챕터 × 25문장 (PDF 목차 기준)
    itemCount: 150,
    chapterCount: 6,
    features: ["sentences", "conversation", "romanization", "review"],
    format: "PDF",
    editions: {
      en: {
        slug: "krl-ep08-en-study-guide",
        language: "en",
        messagesKey: "krlEp08En",
        file: "KRL_EP08_Study_Guide.pdf",
        downloadFileName: "Hangyul_Korean_Real_Life_EP08_Study_Guide_EN.pdf",
        // 실제 PDF 페이지 수 (표지·마지막 페이지 포함, pdfinfo 기준)
        pageCount: 51,
      },
    },
  },
  {
    // 30 Korean Sentence Patterns You Need Every Day (PDF 표지·메타데이터 기준)
    id: "korean-real-life-ep09",
    pageSlug: "30-korean-sentence-patterns-ep09",
    defaultEdition: "en",
    contentUpdatedAt: "2026-12-29",
    formatMessagesKey: "realLifeSentences",
    series: "Korean Real Life",
    episode: "EP09",
    // 아직 연결된 영상이 없습니다. 영상이 공개되면 available + url로 바꿉니다.
    youtube: { status: "comingSoon" },
    // 001–150, 6개 챕터 × 25문장 (PDF 목차 기준)
    itemCount: 150,
    chapterCount: 6,
    features: ["sentences", "conversation", "romanization", "review"],
    format: "PDF",
    editions: {
      en: {
        slug: "krl-ep09-en-study-guide",
        language: "en",
        messagesKey: "krlEp09En",
        file: "KRL_EP09_Study_Guide.pdf",
        downloadFileName: "Hangyul_Korean_Real_Life_EP09_Study_Guide_EN.pdf",
        // 실제 PDF 페이지 수 (표지·마지막 페이지 포함, pdfinfo 기준)
        pageCount: 52,
      },
    },
  },
  {
    // Eating Out in Korea: 150 Korean Phrases (PDF 표지·메타데이터 기준)
    id: "korean-real-life-ep10",
    pageSlug: "eating-out-in-korea-150-korean-phrases-ep10",
    defaultEdition: "en",
    contentUpdatedAt: "2026-12-29",
    formatMessagesKey: "realLifeSentences",
    series: "Korean Real Life",
    episode: "EP10",
    // 아직 연결된 영상이 없습니다. 영상이 공개되면 available + url로 바꿉니다.
    youtube: { status: "comingSoon" },
    // 001–150, 6개 챕터 × 25문장 (PDF 목차 기준)
    itemCount: 150,
    chapterCount: 6,
    features: ["sentences", "conversation", "romanization", "review"],
    format: "PDF",
    editions: {
      en: {
        slug: "krl-ep10-en-study-guide",
        language: "en",
        messagesKey: "krlEp10En",
        file: "KRL_EP10_Study_Guide.pdf",
        downloadFileName: "Hangyul_Korean_Real_Life_EP10_Study_Guide_EN.pdf",
        // 실제 PDF 페이지 수 (표지·마지막 페이지 포함, pdfinfo 기준)
        pageCount: 52,
      },
    },
  },
] as const satisfies readonly ResourceFamily[];

type Families = (typeof DOWNLOAD_RESOURCE_FAMILIES)[number];
export type DownloadResourceSlug =
  Families["editions"][keyof Families["editions"]]["slug"];

export type ResolvedResource = {
  family: ResourceFamily;
  edition: ResourceEdition;
};

const BY_SLUG = new Map<string, ResolvedResource>();
const BY_PAGE_SLUG = new Map<string, ResourceFamily>();
for (const family of DOWNLOAD_RESOURCE_FAMILIES as readonly ResourceFamily[]) {
  if (BY_PAGE_SLUG.has(family.pageSlug)) {
    throw new Error(`Duplicate resource page slug: ${family.pageSlug}`);
  }
  if (!Object.hasOwn(family.editions, family.defaultEdition)) {
    throw new Error(`Missing default edition for ${family.id}`);
  }
  BY_PAGE_SLUG.set(family.pageSlug, family);
  for (const edition of Object.values(family.editions)) {
    if (BY_SLUG.has(edition.slug)) {
      throw new Error(`Duplicate download resource slug: ${edition.slug}`);
    }
    BY_SLUG.set(edition.slug, { family, edition });
  }
}

export const DOWNLOAD_RESOURCE_SLUGS = [...BY_SLUG.keys()] as DownloadResourceSlug[];

/** 레지스트리 순서의 모든 가족 (자료 목록·내부 링크·sitemap) */
export const RESOURCE_FAMILIES =
  DOWNLOAD_RESOURCE_FAMILIES as readonly ResourceFamily[];

/** 대표 주소 slug 목록 (/<UI 언어>/resources/<pageSlug>) */
export const RESOURCE_PAGE_SLUGS = RESOURCE_FAMILIES.map((f) => f.pageSlug);

/** 대표 주소 slug → 가족 (없으면 null) */
export function getResourceFamilyByPageSlug(
  pageSlug: string | null | undefined
): ResourceFamily | null {
  return (pageSlug && BY_PAGE_SLUG.get(pageSlug)) || null;
}

/**
 * 화면 언어에서 보여줄 판: 그 언어로 쓰인 판이 실제로 있으면 그 판,
 * 없으면 가족의 기본 판 (PDF 언어를 지어내지 않습니다).
 */
export function getEditionForLocale(
  family: ResourceFamily,
  uiLanguage: string
): ResourceEdition {
  return (
    getSiblingEdition(family, uiLanguage) ??
    family.editions[family.defaultEdition]
  );
}

/** 등록된 판만 돌려줍니다. */
export function getDownloadResource(
  slug: string | null | undefined
): ResolvedResource | null {
  return (slug && BY_SLUG.get(slug)) || null;
}

/** 같은 가족 안에서 해당 언어로 쓰인 판 (없으면 null — 판을 지어내지 않습니다) */
export function getSiblingEdition(
  family: ResourceFamily,
  language: string
): ResourceEdition | null {
  return Object.hasOwn(family.editions, language)
    ? family.editions[language]
    : null;
}
