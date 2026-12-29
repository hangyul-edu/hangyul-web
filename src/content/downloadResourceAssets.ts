import type { StaticImageData } from "next/image";

import type { DownloadResourceSlug } from "./downloadResources";

import ep01EnCover from "@/assets/images/resources/ep01-en-study-guide/cover.webp";
import ep01EnPage3 from "@/assets/images/resources/ep01-en-study-guide/page-3.webp";
import ep01EnPage21 from "@/assets/images/resources/ep01-en-study-guide/page-21.webp";
import ep01EnOg from "@/assets/images/resources/ep01-en-study-guide/og.jpg";
import ep02EnCover from "@/assets/images/resources/ep02-en-study-guide/cover.webp";
import ep02EnPage3 from "@/assets/images/resources/ep02-en-study-guide/page-3.webp";
import ep02EnPage10 from "@/assets/images/resources/ep02-en-study-guide/page-10.webp";
import ep02EnOg from "@/assets/images/resources/ep02-en-study-guide/og.jpg";
import words500EnCover from "@/assets/images/resources/ep01-en-500-essential-korean-words-study-guide/cover.webp";
import words500EnPage4 from "@/assets/images/resources/ep01-en-500-essential-korean-words-study-guide/page-4.webp";
import words500EnPage65 from "@/assets/images/resources/ep01-en-500-essential-korean-words-study-guide/page-65.webp";
import words500EnOg from "@/assets/images/resources/ep01-en-500-essential-korean-words-study-guide/og.jpg";
import ep03EnCover from "@/assets/images/resources/ep03-en-study-guide/cover.webp";
import ep03EnPage3 from "@/assets/images/resources/ep03-en-study-guide/page-3.webp";
import ep03EnPage14 from "@/assets/images/resources/ep03-en-study-guide/page-14.webp";
import ep03EnOg from "@/assets/images/resources/ep03-en-study-guide/og.jpg";
import words1000EnCover from "@/assets/images/resources/ep02-en-1000-korean-words-study-guide/cover.webp";
import words1000EnPage4 from "@/assets/images/resources/ep02-en-1000-korean-words-study-guide/page-4.webp";
import words1000EnPage12 from "@/assets/images/resources/ep02-en-1000-korean-words-study-guide/page-12.webp";
import words1000EnOg from "@/assets/images/resources/ep02-en-1000-korean-words-study-guide/og.jpg";
import topikL01Cover from "@/assets/images/resources/topik-l01-study-guide/cover.webp";
import topikL01Page5 from "@/assets/images/resources/topik-l01-study-guide/page-5.webp";
import topikL01Page8 from "@/assets/images/resources/topik-l01-study-guide/page-8.webp";
import topikL01Og from "@/assets/images/resources/topik-l01-study-guide/og.jpg";
import topikL02Cover from "@/assets/images/resources/topik-l02-study-guide/cover.webp";
import topikL02Page5 from "@/assets/images/resources/topik-l02-study-guide/page-5.webp";
import topikL02Page8 from "@/assets/images/resources/topik-l02-study-guide/page-8.webp";
import topikL02Og from "@/assets/images/resources/topik-l02-study-guide/og.jpg";
import topikL03Cover from "@/assets/images/resources/topik-l03-study-guide/cover.webp";
import topikL03Page5 from "@/assets/images/resources/topik-l03-study-guide/page-5.webp";
import topikL03Page8 from "@/assets/images/resources/topik-l03-study-guide/page-8.webp";
import topikL03Og from "@/assets/images/resources/topik-l03-study-guide/og.jpg";
import topikL04Cover from "@/assets/images/resources/topik-l04-study-guide/cover.webp";
import topikL04Page5 from "@/assets/images/resources/topik-l04-study-guide/page-5.webp";
import topikL04Page8 from "@/assets/images/resources/topik-l04-study-guide/page-8.webp";
import topikL04Og from "@/assets/images/resources/topik-l04-study-guide/og.jpg";
import topikL05Cover from "@/assets/images/resources/topik-l05-study-guide/cover.webp";
import topikL05Page5 from "@/assets/images/resources/topik-l05-study-guide/page-5.webp";
import topikL05Page8 from "@/assets/images/resources/topik-l05-study-guide/page-8.webp";
import topikL05Og from "@/assets/images/resources/topik-l05-study-guide/og.jpg";
import topikL06Cover from "@/assets/images/resources/topik-l06-study-guide/cover.webp";
import topikL06Page5 from "@/assets/images/resources/topik-l06-study-guide/page-5.webp";
import topikL06Page8 from "@/assets/images/resources/topik-l06-study-guide/page-8.webp";
import topikL06Og from "@/assets/images/resources/topik-l06-study-guide/og.jpg";
import krlEp01Cover from "@/assets/images/resources/krl-ep01-en-study-guide/cover.webp";
import krlEp01Page3 from "@/assets/images/resources/krl-ep01-en-study-guide/page-3.webp";
import krlEp01Page9 from "@/assets/images/resources/krl-ep01-en-study-guide/page-9.webp";
import krlEp01Og from "@/assets/images/resources/krl-ep01-en-study-guide/og.jpg";
import krlEp02Cover from "@/assets/images/resources/krl-ep02-en-study-guide/cover.webp";
import krlEp02Page3 from "@/assets/images/resources/krl-ep02-en-study-guide/page-3.webp";
import krlEp02Page9 from "@/assets/images/resources/krl-ep02-en-study-guide/page-9.webp";
import krlEp02Og from "@/assets/images/resources/krl-ep02-en-study-guide/og.jpg";
import krlEp03Cover from "@/assets/images/resources/krl-ep03-en-study-guide/cover.webp";
import krlEp03Page3 from "@/assets/images/resources/krl-ep03-en-study-guide/page-3.webp";
import krlEp03Page9 from "@/assets/images/resources/krl-ep03-en-study-guide/page-9.webp";
import krlEp03Og from "@/assets/images/resources/krl-ep03-en-study-guide/og.jpg";
import krlEp04Cover from "@/assets/images/resources/krl-ep04-en-study-guide/cover.webp";
import krlEp04Page3 from "@/assets/images/resources/krl-ep04-en-study-guide/page-3.webp";
import krlEp04Page9 from "@/assets/images/resources/krl-ep04-en-study-guide/page-9.webp";
import krlEp04Og from "@/assets/images/resources/krl-ep04-en-study-guide/og.jpg";
import krlEp05Cover from "@/assets/images/resources/krl-ep05-en-study-guide/cover.webp";
import krlEp05Page3 from "@/assets/images/resources/krl-ep05-en-study-guide/page-3.webp";
import krlEp05Page9 from "@/assets/images/resources/krl-ep05-en-study-guide/page-9.webp";
import krlEp05Og from "@/assets/images/resources/krl-ep05-en-study-guide/og.jpg";
import krlEp06Cover from "@/assets/images/resources/krl-ep06-en-study-guide/cover.webp";
import krlEp06Page3 from "@/assets/images/resources/krl-ep06-en-study-guide/page-3.webp";
import krlEp06Page9 from "@/assets/images/resources/krl-ep06-en-study-guide/page-9.webp";
import krlEp06Og from "@/assets/images/resources/krl-ep06-en-study-guide/og.jpg";
import krlEp07Cover from "@/assets/images/resources/krl-ep07-en-study-guide/cover.webp";
import krlEp07Page3 from "@/assets/images/resources/krl-ep07-en-study-guide/page-3.webp";
import krlEp07Page9 from "@/assets/images/resources/krl-ep07-en-study-guide/page-9.webp";
import krlEp07Og from "@/assets/images/resources/krl-ep07-en-study-guide/og.jpg";
import krlEp08Cover from "@/assets/images/resources/krl-ep08-en-study-guide/cover.webp";
import krlEp08Page3 from "@/assets/images/resources/krl-ep08-en-study-guide/page-3.webp";
import krlEp08Page9 from "@/assets/images/resources/krl-ep08-en-study-guide/page-9.webp";
import krlEp08Og from "@/assets/images/resources/krl-ep08-en-study-guide/og.jpg";
import krlEp09Cover from "@/assets/images/resources/krl-ep09-en-study-guide/cover.webp";
import krlEp09Page3 from "@/assets/images/resources/krl-ep09-en-study-guide/page-3.webp";
import krlEp09Page9 from "@/assets/images/resources/krl-ep09-en-study-guide/page-9.webp";
import krlEp09Og from "@/assets/images/resources/krl-ep09-en-study-guide/og.jpg";
import krlEp10Cover from "@/assets/images/resources/krl-ep10-en-study-guide/cover.webp";
import krlEp10Page3 from "@/assets/images/resources/krl-ep10-en-study-guide/page-3.webp";
import krlEp10Page9 from "@/assets/images/resources/krl-ep10-en-study-guide/page-9.webp";
import krlEp10Og from "@/assets/images/resources/krl-ep10-en-study-guide/og.jpg";

/**
 * 판(edition)별 이미지. scripts/generate-resource-previews.ts 로 실제 PDF에서 만듭니다.
 * 키 타입이 등록된 slug 전체이므로, 판을 추가하고 여기를 빠뜨리면 타입 오류가 납니다.
 *
 * 미리보기 alt 문구는 messages의 ResourceDownload.resources.<messagesKey>.previews.<altKey>
 */
export type ResourceEditionAssets = {
  cover: StaticImageData;
  /** "A look inside" 썸네일 (최대 2장) */
  previews: {
    image: StaticImageData;
    altKey: "chapter" | "review" | "checklist";
  }[];
  /** 1200×630 공유 이미지 */
  ogImage: StaticImageData;
};

export const DOWNLOAD_RESOURCE_ASSETS: Record<
  DownloadResourceSlug,
  ResourceEditionAssets
> = {
  "ep01-en-study-guide": {
    cover: ep01EnCover,
    previews: [
      { image: ep01EnPage3, altKey: "chapter" },
      { image: ep01EnPage21, altKey: "review" },
    ],
    ogImage: ep01EnOg,
  },
  "ep02-en-study-guide": {
    cover: ep02EnCover,
    previews: [
      { image: ep02EnPage3, altKey: "chapter" },
      { image: ep02EnPage10, altKey: "review" },
    ],
    ogImage: ep02EnOg,
  },
  "ep01-en-500-essential-korean-words-study-guide": {
    cover: words500EnCover,
    previews: [
      // p.4: 1장 단어 본문 (단어·로마자·품사·뜻·예문·용법 메모)
      { image: words500EnPage4, altKey: "chapter" },
      // p.65: 빠른 참고표 & 체크리스트 (복습 진도 체크)
      { image: words500EnPage65, altKey: "checklist" },
    ],
    ogImage: words500EnOg,
  },
  "ep03-en-study-guide": {
    cover: ep03EnCover,
    previews: [
      // p.3: 1장 문장 본문 (문장·뜻·로마자·용법 메모·실제 대화)
      { image: ep03EnPage3, altKey: "chapter" },
      // p.14: 2장 마지막 문장 + A–D 네 문제가 다 보이는 챕터 복습
      { image: ep03EnPage14, altKey: "review" },
    ],
    ogImage: ep03EnOg,
  },
  "ep02-en-1000-korean-words-study-guide": {
    cover: words1000EnCover,
    previews: [
      // p.4: 1장 단어 본문 (단어·로마자·품사·뜻·예문·용법 메모)
      { image: words1000EnPage4, altKey: "chapter" },
      // p.12: 2장 마지막 단어 + A–C 챕터 복습
      { image: words1000EnPage12, altKey: "review" },
    ],
    ogImage: words1000EnOg,
  },
  "topik-l01-study-guide": {
    cover: topikL01Cover,
    previews: [
      // p.5: 1유닛 단어 본문 (번호·단어·로마자·우선순위·품사·뜻·예문·용법 메모)
      { image: topikL01Page5, altKey: "chapter" },
      // p.8: 1유닛 복습 (A–E 다섯 가지 연습 + 셀프 체크)
      { image: topikL01Page8, altKey: "review" },
    ],
    ogImage: topikL01Og,
  },
  "topik-l02-study-guide": {
    cover: topikL02Cover,
    previews: [
      // p.5: 1유닛 단어 본문 (번호·단어·로마자·우선순위·품사·뜻·예문·용법 메모)
      { image: topikL02Page5, altKey: "chapter" },
      // p.8: 1유닛 복습 (A–E 다섯 가지 연습 + 셀프 체크)
      { image: topikL02Page8, altKey: "review" },
    ],
    ogImage: topikL02Og,
  },
  "topik-l03-study-guide": {
    cover: topikL03Cover,
    previews: [
      // p.5: 1유닛 단어 본문 (번호·단어·로마자·우선순위·품사·뜻·예문·용법 메모)
      { image: topikL03Page5, altKey: "chapter" },
      // p.8: 1유닛 복습 (A–E 다섯 가지 연습 + 셀프 체크)
      { image: topikL03Page8, altKey: "review" },
    ],
    ogImage: topikL03Og,
  },
  "topik-l04-study-guide": {
    cover: topikL04Cover,
    previews: [
      // p.5: 1유닛 단어 본문 (번호·단어·로마자·우선순위·품사·뜻·예문·용법 메모)
      { image: topikL04Page5, altKey: "chapter" },
      // p.8: 1유닛 복습 (A–E 다섯 가지 연습 + 셀프 체크)
      { image: topikL04Page8, altKey: "review" },
    ],
    ogImage: topikL04Og,
  },
  "topik-l05-study-guide": {
    cover: topikL05Cover,
    previews: [
      // p.5: 1유닛 단어 본문 (번호·단어·로마자·우선순위·품사·뜻·예문·용법 메모)
      { image: topikL05Page5, altKey: "chapter" },
      // p.8: 1유닛 복습 (A–E 다섯 가지 연습 + 셀프 체크)
      { image: topikL05Page8, altKey: "review" },
    ],
    ogImage: topikL05Og,
  },
  "topik-l06-study-guide": {
    cover: topikL06Cover,
    previews: [
      // p.5: 1유닛 단어 본문 (번호·단어·로마자·우선순위·품사·뜻·예문·용법 메모)
      { image: topikL06Page5, altKey: "chapter" },
      // p.8: 1유닛 복습 (A–E 다섯 가지 연습 + 셀프 체크)
      { image: topikL06Page8, altKey: "review" },
    ],
    ogImage: topikL06Og,
  },
  "krl-ep01-en-study-guide": {
    cover: krlEp01Cover,
    previews: [
      // p.3: 1장 문장 본문 (문장·뜻·로마자·용법 메모·실제 대화)
      { image: krlEp01Page3, altKey: "chapter" },
      // p.9: 1장 마지막 두 문장 + 챕터 복습 (A–D)
      { image: krlEp01Page9, altKey: "review" },
    ],
    ogImage: krlEp01Og,
  },
  "krl-ep02-en-study-guide": {
    cover: krlEp02Cover,
    previews: [
      // p.3: 1장 문장 본문 (문장·뜻·로마자·용법 메모·실제 대화)
      { image: krlEp02Page3, altKey: "chapter" },
      // p.9: 1장 마지막 두 문장 + 챕터 복습 (A–D)
      { image: krlEp02Page9, altKey: "review" },
    ],
    ogImage: krlEp02Og,
  },
  "krl-ep03-en-study-guide": {
    cover: krlEp03Cover,
    previews: [
      // p.3: 1장 문장 본문 (문장·뜻·로마자·용법 메모·실제 대화)
      { image: krlEp03Page3, altKey: "chapter" },
      // p.9: 1장 마지막 두 문장 + 챕터 복습 (A–D)
      { image: krlEp03Page9, altKey: "review" },
    ],
    ogImage: krlEp03Og,
  },
  "krl-ep04-en-study-guide": {
    cover: krlEp04Cover,
    previews: [
      // p.3: 1장 문장 본문 (문장·뜻·로마자·용법 메모·실제 대화)
      { image: krlEp04Page3, altKey: "chapter" },
      // p.9: 1장 마지막 두 문장 + 챕터 복습 (A–D)
      { image: krlEp04Page9, altKey: "review" },
    ],
    ogImage: krlEp04Og,
  },
  "krl-ep05-en-study-guide": {
    cover: krlEp05Cover,
    previews: [
      // p.3: 1장 문장 본문 (문장·뜻·로마자·용법 메모·실제 대화)
      { image: krlEp05Page3, altKey: "chapter" },
      // p.9: 1장 마지막 두 문장 + 챕터 복습 (A–D)
      { image: krlEp05Page9, altKey: "review" },
    ],
    ogImage: krlEp05Og,
  },
  "krl-ep06-en-study-guide": {
    cover: krlEp06Cover,
    previews: [
      // p.3: 1장 문장 본문 (문장·뜻·로마자·용법 메모·실제 대화)
      { image: krlEp06Page3, altKey: "chapter" },
      // p.9: 1장 마지막 두 문장 + 챕터 복습 (A–D)
      { image: krlEp06Page9, altKey: "review" },
    ],
    ogImage: krlEp06Og,
  },
  "krl-ep07-en-study-guide": {
    cover: krlEp07Cover,
    previews: [
      // p.3: 1장 문장 본문 (문장·뜻·로마자·용법 메모·실제 대화)
      { image: krlEp07Page3, altKey: "chapter" },
      // p.9: 1장 마지막 두 문장 + 챕터 복습 (A–D)
      { image: krlEp07Page9, altKey: "review" },
    ],
    ogImage: krlEp07Og,
  },
  "krl-ep08-en-study-guide": {
    cover: krlEp08Cover,
    previews: [
      // p.3: 1장 문장 본문 (문장·뜻·로마자·용법 메모·실제 대화)
      { image: krlEp08Page3, altKey: "chapter" },
      // p.9: 1장 마지막 두 문장 + 챕터 복습 (A–D)
      { image: krlEp08Page9, altKey: "review" },
    ],
    ogImage: krlEp08Og,
  },
  "krl-ep09-en-study-guide": {
    cover: krlEp09Cover,
    previews: [
      // p.3: 1장 문장 본문 (문장·뜻·로마자·용법 메모·실제 대화)
      { image: krlEp09Page3, altKey: "chapter" },
      // p.9: 1장 마지막 두 문장 + 챕터 복습 (A–D)
      { image: krlEp09Page9, altKey: "review" },
    ],
    ogImage: krlEp09Og,
  },
  "krl-ep10-en-study-guide": {
    cover: krlEp10Cover,
    previews: [
      // p.3: 1장 문장 본문 (문장·뜻·로마자·용법 메모·실제 대화)
      { image: krlEp10Page3, altKey: "chapter" },
      // p.9: 1장 마지막 두 문장 + 챕터 복습 (A–B, C–D는 다음 쪽)
      { image: krlEp10Page9, altKey: "review" },
    ],
    ogImage: krlEp10Og,
  },
};

export function getResourceAssets(slug: string): ResourceEditionAssets {
  return DOWNLOAD_RESOURCE_ASSETS[slug as DownloadResourceSlug];
}
