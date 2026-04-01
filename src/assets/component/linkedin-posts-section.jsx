import React from "react";

const EMBEDS = [
  {
    src: "https://www.linkedin.com/embed/feed/update/urn:li:share:7442939513338986497?collapsed=1",
    title: "CarCred LinkedIn post",
  },
  {
    src: "https://www.linkedin.com/embed/feed/update/urn:li:share:7440721343379197955?collapsed=1",
    title: "CarCred LinkedIn post",
  },
  {
    src: "https://www.linkedin.com/embed/feed/update/urn:li:share:7435955418767511552?collapsed=1",
    title: "CarCred LinkedIn post",
  },
];

/** Native embed size; we scale down for a compact row */
const IFRAME_W = 700;
const IFRAME_H = 750;

const LinkedInPostsSection = () => {
  return (
    <section
      className="border-y border-gray-200/80 bg-gradient-to-b from-white to-[#F9FAFB] py-12 md:py-16"
      aria-label="CarCred on LinkedIn"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 md:px-12 lg:px-1">
        <h2 className="text-center font-heading text-2xl font-bold text-[#000F40] md:text-3xl">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#26B29A]">LinkedIn</span>
          <span className="mt-2 block">Latest posts</span>
        </h2>

        {/* Single row: no visible scrollbar; touch/drag scroll still works */}
        <div
          className="mt-8 flex flex-nowrap justify-center gap-3 overflow-x-auto pb-2 pt-1 [scrollbar-width:none] [-ms-overflow-style:none] sm:gap-15 md:mt-10 [&::-webkit-scrollbar]:h-0 [&::-webkit-scrollbar]:w-0"
        >
          {EMBEDS.map((item, i) => (
            <CompactLinkedInEmbed key={item.src} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

function CompactLinkedInEmbed({ item, index }) {
  /* Scale embed; wrapper clips overflow (no extra layout space / scrollbar) */
  const scale = 0.52;
  const clipW = Math.round(IFRAME_W * scale);
  const clipH = Math.round(IFRAME_H * scale);

  return (
    <div
      className="shrink-0 overflow-hidden rounded-lg border border-gray-200/90 bg-white shadow-md ring-1 ring-black/5"
      style={{ width: clipW, height: clipH }}
    >
      <iframe
        src={item.src}
        width={IFRAME_W}
        height={IFRAME_H}
        title={`${item.title} ${index + 1}`}
        className="bg-white"
        style={{
          border: 0,
          display: "block",
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
        allowFullScreen
      />
    </div>
  );
}

export default LinkedInPostsSection;
