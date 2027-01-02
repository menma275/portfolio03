export interface Exhibition {
  id: string;
  date: string;
  title: { ja: string; en: string };
  description: { ja: string; en: string };
  role: { ja: string; en: string };
  url?: string;
}

export const exhibitions: Exhibition[] = [
  {
    id: "9",
    date: "2026/12",
    title: {
      ja: "INTERNATIONAL STUDENTS CREATIVE AWARD 2026",
      en: "INTERNATIONAL STUDENTS CREATIVE AWARD 2026",
    },
    description: {
      ja: "ナレッジキャピタル主催の国際学生クリエイティブアワードの受賞・ノミネート作品展示会",
      en: "Exhibition of nominated and award-winning works from the international student creative award organized by Knowledge Capital",
    },
    role: {
      ja: "作品展示",
      en: "Work Exhibition",
    },
    url: "https://kc-i.jp/activity/award/isca/2026/",
  },
  {
    id: "7",
    date: "2026/09",
    title: {
      ja: "HSD-Japan Gateway Summer School 2026 - Mixed Media and Human Data Interaction",
      en: "HSD-Japan Gateway Summer School 2026 - Mixed Media and Human Data Interaction",
    },
    description: {
      ja: "デュッセルドルフ応用科学大学（HSD）主催の国際連携サマースクール・ワークショップ",
      en: "International collaborative summer school and workshop organized by Hochschule Düsseldorf (HSD)",
    },
    role: {
      ja: "サマースクール参加・作品展示",
      en: "Summer School Participation & Work Exhibition",
    },
    url: "https://www.hs-duesseldorf.de/studium/internationales/profil/hsdjapangateway/summer-school",
  },
  {
    id: "8",
    date: "2026/03",
    title: {
      ja: "東京都立大学 卒展 2026 - インダストリアルアート学科 卒業・修了制作研究展",
      en: "Tokyo Metropolitan University Graduation Exhibition 2026 - Department of Industrial Art",
    },
    description: {
      ja: "東京都立大学システムデザイン学部インダストリアルアート学科・学域の卒業・修了制作研究展",
      en: "Graduation Exhibition of the Department of Industrial Art, Tokyo Metropolitan University",
    },
    role: {
      ja: "作品展示",
      en: "Work Exhibition",
    },
    url: "https://industrial-art.sd.tmu.ac.jp/ge2026/ja/",
  },
  {
    id: "6",
    date: "2024/03",
    title: {
      ja: "INSTeM Convention 2024 Spring - 大人のためのリテラシー：これからの知恵と技法を考える",
      en: "INSTeM Convention 2024 Spring - Literacy for Adults: Considering Future Wisdom and Techniques",
    },
    description: {
      ja: "広範なリテラシーをテーマにした展示・ワークショップイベント",
      en: "Exhibition and workshop event themed on broad literacy",
    },
    role: { ja: "作品展示", en: "Work Exhibition" },
    url: "https://instem.jp/event/instem-convention-2024-spring/",
  },
  {
    id: "5",
    date: "2023/12",
    title: {
      ja: "fx(hash)2.0 x KUMALEON - COLORFUL",
      en: "fx(hash)2.0 x KUMALEON - COLORFUL",
    },
    description: {
      ja: "NFTプラットフォームによるGenerative Artキュレーションプログラム",
      en: "Generative Art curation program by NFT platform",
    },
    role: {
      ja: "キュレーション採択・NFT販売",
      en: "Curation selection & NFT sales",
    },
    url: "https://docs.kumaleon.com/colorful/meetup",
  },
  {
    id: "4",
    date: "2023/11",
    title: {
      ja: "東京都立大学 みやこ祭 - インスタレーション展示",
      en: "Tokyo Metropolitan University Miyako Festival - Installation Exhibition",
    },
    description: {
      ja: "大学祭での有志によるインタラクティブアート展示会",
      en: "Interactive art exhibition by volunteers at the university festival",
    },
    role: { ja: "有志作品展示", en: "Volunteer Work Exhibition" },
    url: "https://nothingof.github.io/nove2023_web/",
  },
  {
    id: "3",
    date: "2023/08",
    title: {
      ja: "CCBT - Future Ideations Camp Vol.2 : setup()：ブロックチェーンで新しいルールをつくる",
      en: "CCBT - Future Ideations Camp Vol.2 : setup(): Creating new rules with blockchain",
    },
    description: {
      ja: "NFTやDAOなど新しい創作を探求する5日間の集中キャンプ",
      en: "A 5-day intensive camp exploring new creations such as NFTs and DAOs",
    },
    role: {
      ja: "ハッカソン参加・作品展示",
      en: "Hackathon participation & Work Exhibition",
    },
    url: "https://ccbt.rekibun.or.jp/events/future-ideations-camp02",
  },
  {
    id: "2",
    date: "2023/06",
    title: {
      ja: "Processing Community Day Tokyo 2023",
      en: "Processing Community Day Tokyo 2023",
    },
    description: {
      ja: "Processing Community JapanによるGenerative Art作品展示会",
      en: "Generative Art exhibition by Processing Community Japan",
    },
    role: { ja: "作品展示", en: "Work Exhibition" },
    url: "https://www.hikarie8.com/cube/exhibition/2023/05/pcd-tokyo-2023.shtml",
  },
  {
    id: "1",
    date: "2023/06",
    title: {
      ja: "Proof of X - Blockchain As a New Medium For Art",
      en: "Proof of X - Blockchain As a New Medium For Art",
    },
    description: {
      ja: "ブロックチェーン及びスマートコントラクトにフォーカスした作品展示会",
      en: "Exhibition focusing on blockchain and smart contracts",
    },
    role: { ja: "作品展示・NFT販売", en: "Work Exhibition & NFT Sales" },
    url: "https://proofofx.art/2023",
  },
];
