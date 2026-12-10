import { notFound } from "next/navigation";
import { works, awards } from "@/data";
import { Metadata } from "next";
import { WorkDetailContent } from "@/components/WorkDetailContent";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const work = works.find((w) => w.id === id);

  if (!work) return {};

  const title =
    work.title.ja === work.title.en
      ? work.title.ja
      : `${work.title.ja} / ${work.title.en}`;

  return {
    title,
    openGraph: {
      title,
      description: work.description,
      images: [work.imageUrl],
    },
  };
}

export async function generateStaticParams() {
  return works.map((work) => ({
    id: work.id,
  }));
}

function getYouTubeEmbedUrl(url: string | undefined): string | null {
  if (!url) return null;
  const regExp =
    /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  if (match && match[2].length === 11) {
    return `https://www.youtube.com/embed/${match[2]}`;
  }
  return null;
}

function getRelatedWorks(currentWork: (typeof works)[0]) {
  return works
    .filter((w) => w.id !== currentWork.id)
    .map((w) => {
      let score = w.category === currentWork.category ? 3 : 0;
      score += w.technologies.filter((t) =>
        currentWork.technologies.includes(t),
      ).length;
      return { work: w, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map((item) => item.work);
}

export default async function WorkDetailPage({ params }: PageProps) {
  const { id } = await params;
  const work = works.find((w) => w.id === id);

  if (!work) {
    notFound();
  }

  const workAwards = awards.filter((a) => a.workId === id);
  const embedUrl = getYouTubeEmbedUrl(work.youtube);
  const relatedWorks = getRelatedWorks(work);

  return (
    <WorkDetailContent
      work={work}
      workAwards={workAwards}
      embedUrl={embedUrl}
      relatedWorks={relatedWorks}
    />
  );
}
