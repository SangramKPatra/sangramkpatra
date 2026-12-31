interface SlideViewProps {
  slide: {
    type: string;
    title?: string;
    content?: string;
    image?: string;
  };
  index: number;
  total: number;
}

export default function SlideView({ slide, index, total }: SlideViewProps) {
  return (
    <section className="slide bg-ink-900 text-paper p-8 min-h-screen flex flex-col items-center justify-center">
      <div className="max-w-[16in] w-full flex flex-col gap-8">
        {/* Slide number */}
        <div className="flex justify-between w-full px-4">
          <span className="text-paper-dim text-sm">{index + 1} / {total}</span>
        </div>

        {/* Title slide */}
        {slide.type === "title" && (
          <div className="flex flex-col items-center gap-4 text-center">
            <h1 className="font-display font-bold text-6xl md:text-8xl text-paper mb-4 leading-tight">
              {slide.title}
            </h1>
            <p className="text-paper-dim text-xl max-w-[62ch]">{slide.content}</p>
            <div className="w-24 h-24 rounded-full bg-ink-800 border border-line flex items-center justify-center mb-6">
              <span className="font-display font-bold text-signal text-3xl">{slide.image}</span>
            </div>
          </div>
        )}

        {/* Content slide */}
        {slide.type === "content" && (
          <div className="flex flex-col gap-6">
            <h2 className="font-display font-bold text-3xl text-paper">
              {slide.title}
            </h2>
            {slide.content && (
              <div className="text-paper-dim leading-relaxed">
                <p>{slide.content}</p>
              </div>
            )}
            {slide.image && (
              <img
                src={slide.image}
                alt=""
                className="w-[12in] h-auto rounded-[var(--radius-card)] border border-line"
              />
            )}
          </div>
        )}
      </div>
    </section>
  );
}
