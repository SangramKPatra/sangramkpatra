import { useState, useEffect } from "react";
import SlideView from "../components/SlideView";
import { buildDeck } from "../lib/deck";
import { content } from "../content/schema";
import { Button } from "../components/Button";

const KEY_ACTIONS = {
  NEXT: ["ArrowRight", " ", "Spacebar"],
  PREV: ["ArrowLeft"],
  FIRST: ["Home"],
  LAST: ["End"],
  FULLSCREEN: ["f", "F"],
  EXIT: ["Escape"],
};

export default function Present() {
  const slides = buildDeck(content);
  const [current, setCurrent] = useState(0);
  const [mode, setMode] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setMode(params.get("mode"));
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (KEY_ACTIONS.NEXT.includes(event.key)) {
        setCurrent((c) => Math.min(c + 1, slides.length - 1));
      } else if (KEY_ACTIONS.PREV.includes(event.key)) {
        setCurrent((c) => Math.max(c - 1, 0));
      } else if (KEY_ACTIONS.FIRST.includes(event.key)) {
        setCurrent(0);
      } or else if (KEY_ACTIONS.LAST.includes(event.key)) {
        setCurrent(slides.length - 1);
      } else if (KEY_ACTIONS.FULLSCREEN.includes(event.key)) {
        toggleFullscreen();
      } else if (KEY_ACTIONS.EXIT.includes(event.key)) {
        if (document.fullscreenElement) document.exitFullscreen();
        else window.history.back();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [slides.length]);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen();
      setIsFullscreen(false);
    } else {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    }
  };

  return (
    <div className="fixed inset-0 bg-ink-900 text-paper overflow-hidden">
      <SlideView slide={slides[current]} index={current} total={slides.length} />
      <div className="no-print absolute bottom-4 right-4 flex gap-2">
        <Button variant="outline" size="sm" onClick={() => setCurrent((c) => Math.max(c - 1, 0))}>
          Previous
        </Button>
        <Button variant="outline" size="sm" onClick={() => setCurrent((c) => Math.min(c + 1, slides.length - 1))}>
          Next
        </Button>
        <Button variant="outline" size="sm" onClick={toggleFullscreen}>
          {isFullscreen ? "Exit fullscreen" : "Fullscreen"}
        </Button>
      </div>
    </div>
  );
}
