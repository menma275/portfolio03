import { Metadata } from "next";
import { getSortedPostsData } from "@/lib/notes";
import { FadeIn } from "@/components/FadeIn";
import { NoteCard } from "@/components/NoteCard";

export const metadata: Metadata = {
  title: "Notes",
};

export default function NotesPage() {
  const posts = getSortedPostsData();

  return (
    <div className="flex flex-col gap-6">
      <div className="transition-all duration-300">
        <div className="flex flex-col gap-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post, index) => (
              <FadeIn key={post.slug} delay={Math.min(index, 6) * 0.04}>
                <NoteCard post={post} priority={index < 3} />
              </FadeIn>
            ))}
          </div>
          {posts.length === 0 && (
            <p className="text-fg-secondary font-mono text-sm py-12 text-center">
              No posts found.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
