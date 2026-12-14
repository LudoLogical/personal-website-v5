"use client";

import { useState, type ReactNode } from "react";
import Lightbox from "@/components/media/Lightbox";

/**
 * The origin from which every embedded YouTube player is loaded:
 * YouTube's privacy-enhanced mode, which sets no tracking cookies
 * until the visitor plays a video.
 */
const EMBED_ORIGIN = "https://www.youtube-nocookie.com";

/**
 * The aspect ratio (width divided by height) of every embedded video.
 */
const VIDEO_ASPECT_RATIO = 16 / 9;

export type YouTubeLightboxTriggerProps = {
  /**
   * The ID of the YouTube video to be played.
   */
  videoID: string;

  /**
   * The title of the video, which labels the {@link Lightbox}
   * and the embedded player.
   */
  title: string;

  /**
   * Classes for the `<button>` of this {@link YouTubeLightboxTrigger}.
   */
  className?: string;

  /**
   * The content of the button, which must be phrasing content.
   */
  children: ReactNode;
};

/**
 * Renders a button that, when clicked (or tapped), opens the specified YouTube
 * video in a {@link Lightbox} (in a card beneath an empty title bar, since
 * the videos depict their own browser chrome), where it starts playing
 * immediately. The player is loaded only while the {@link Lightbox} is open.
 */
const YouTubeLightboxTrigger = ({
  videoID,
  title,
  className,
  children,
}: YouTubeLightboxTriggerProps) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        className={className}
        onClick={() => setOpen(true)}
      >
        {children}
      </button>
      {open && (
        <Lightbox
          label={`Demo video: ${title}`}
          aspectRatio={VIDEO_ASPECT_RATIO}
          onClose={() => setOpen(false)}
        >
          <iframe
            src={`${EMBED_ORIGIN}/embed/${videoID}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            // YouTube refuses to play embeds whose requests carry no referrer
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="absolute inset-0 size-full border-0"
          />
        </Lightbox>
      )}
    </>
  );
};

export default YouTubeLightboxTrigger;
