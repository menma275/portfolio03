import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ViewTransition } from "react";
import { PostMetadata } from "@/lib/notes";

interface NoteCardProps {
  post: PostMetadata;
  priority?: boolean;
}

export const NoteCard: React.FC<NoteCardProps> = ({
  post,
  priority = false,
}) => {
  const thumbnailImage = post.thumbnail ? (
    <Image
      src={post.thumbnail}
      alt={post.title}
      fill
      priority={priority}
      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
      className="object-cover object-center rounded-lg group-hover:scale-[1.02] transition-transform duration-500"
    />
  ) : null;

  return (
    <Link
      href={`/notes/${post.slug}`}
      className="group flex flex-col gap-3 bg-bg-secondary hover:opacity-90 border border-transparent hover:border-border transition-all duration-300 rounded-lg overflow-hidden h-full"
    >
      {thumbnailImage && (
        <div className="w-full aspect-[16/9] relative overflow-hidden bg-bg-secondary rounded-lg">
          {ViewTransition ? (
            <ViewTransition name={`note-img-${post.slug}`}>
              {thumbnailImage}
            </ViewTransition>
          ) : (
            thumbnailImage
          )}
        </div>
      )}
      <div className="flex flex-col gap-2 p-4 pt-2">
        {ViewTransition ? (
          <ViewTransition name={`note-date-${post.slug}`}>
            <span className="text-fg-secondary text-2xs font-mono">
              {post.date}
            </span>
          </ViewTransition>
        ) : (
          <span className="text-fg-secondary text-2xs font-mono">
            {post.date}
          </span>
        )}
        {ViewTransition ? (
          <ViewTransition name={`note-title-${post.slug}`}>
            <h3 className="text-fg-primary font-medium line-clamp-2 leading-snug group-hover:text-fg-primary transition-colors">
              {post.title}
            </h3>
          </ViewTransition>
        ) : (
          <h3 className="text-fg-primary font-medium line-clamp-2 leading-snug group-hover:text-fg-primary transition-colors">
            {post.title}
          </h3>
        )}
        {post.excerpt && (
          <p className="text-fg-secondary text-xs line-clamp-3 leading-relaxed mt-1">
            {post.excerpt}
          </p>
        )}
      </div>
    </Link>
  );
};
