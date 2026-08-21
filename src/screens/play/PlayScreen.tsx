import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import ConcubineCard from "@/screens/play/ConcubineCard";
import ConcubineDetailScreen from "@/screens/play/ConcubineDetailScreen";
import { concubines, Concubine } from "@/screens/play/concubines";
import { kimGwibiEnding } from "@/screens/route/concubine-routes";
import { playSound, SOUNDS } from "@/lib/sounds";

type PlayStage = "selection" | "detail";

const PlayScreen = () => {
  const navigate = useNavigate();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [stage, setStage] = useState<PlayStage>("selection");
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "center",
    containScroll: false,
    loop: true,
  });

  const handleSelect = (concubine: Concubine) => {
    playSound(SOUNDS.click);

    if (concubine.routeId === "kim-gwibi") {
      navigate("/gameover", {
        state: {
          name: concubine.name,
          customDeath: kimGwibiEnding,
        },
      });
      return;
    }

    navigate(`/route/${concubine.routeId}`);
  };

  useEffect(() => {
    if (!emblaApi) return;

    const syncCarouselState = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
      setCanScrollPrev(emblaApi.canScrollPrev());
      setCanScrollNext(emblaApi.canScrollNext());
    };

    syncCarouselState();
    emblaApi.on("select", syncCarouselState);
    emblaApi.on("reInit", syncCarouselState);

    return () => {
      emblaApi.off("select", syncCarouselState);
      emblaApi.off("reInit", syncCarouselState);
    };
  }, [emblaApi]);

  const handleCardClick = (concubine: Concubine, index: number) => {
    if (emblaApi && selectedIndex !== index) {
      playSound(SOUNDS.click);
      emblaApi.scrollTo(index);
      return;
    }

    setStage("detail");
  };

  const handlePrev = () => {
    if (!emblaApi || !canScrollPrev) return;
    playSound(SOUNDS.click);
    emblaApi.scrollPrev();
  };

  const handleNext = () => {
    if (!emblaApi || !canScrollNext) return;
    playSound(SOUNDS.click);
    emblaApi.scrollNext();
  };

  const selectedConcubine = concubines[selectedIndex] ?? concubines[0];

  if (stage === "detail") {
    return (
      <ConcubineDetailScreen
        concubine={selectedConcubine}
        onBack={() => setStage("selection")}
        onChoose={() => handleSelect(selectedConcubine)}
      />
    );
  }

  return (
    <main className="relative flex h-[100svh] flex-col overflow-hidden bg-background bg-imperial-pattern">
      <div className="h-1 w-full shrink-0 bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex min-h-0 flex-1 flex-col justify-center"
      >
        <header className="shrink-0 px-4 pb-5 pt-7 text-center sm:pb-6 sm:pt-8">
          <motion.h1
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="type-page-title mb-2 text-primary text-shadow-gold"
          >
            황제가 원하는 후궁은?
          </motion.h1>
          <p className="type-body-sm text-muted-foreground">
            폐하께서 마음에 둔 이는 누구일꼬...
          </p>
        </header>

        <div className="relative shrink-0">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-4 bg-gradient-to-r from-background/70 to-transparent sm:w-8" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-4 bg-gradient-to-l from-background/70 to-transparent sm:w-8" />

          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex touch-pan-y px-2 py-2 sm:px-6 lg:px-10">
              {concubines.map((concubine, i) => (
                <motion.div
                  key={concubine.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="flex min-w-0 shrink-0 basis-[76%] justify-center px-2 sm:basis-[324px] sm:px-3 lg:basis-[348px]"
                >
                  <div
                    className={`transition-all duration-300 ${
                      selectedIndex === i
                        ? "scale-100 opacity-100"
                        : "scale-[0.94] opacity-55"
                    }`}
                  >
                    <ConcubineCard
                      name={concubine.name}
                      title={concubine.title}
                      image={concubine.image}
                      status={concubine.status}
                      grayscale={concubine.grayscale}
                      onClick={() => handleCardClick(concubine, i)}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <nav aria-label="후궁 목록 이동" className="flex shrink-0 items-center justify-center gap-3 px-4 pt-4 sm:pt-5">
          <button
            type="button"
            onClick={handlePrev}
            disabled={!canScrollPrev}
            className="cta-compact cta-label min-w-[88px]"
          >
            이전
          </button>

          <div className="flex items-center gap-2">
            {concubines.map((concubine, i) => (
              <button
                key={concubine.id}
                type="button"
                onClick={() => emblaApi?.scrollTo(i)}
                aria-label={`${concubine.name} 보기`}
                className={`h-2.5 rounded-full transition-all ${
                  selectedIndex === i
                    ? "w-8 bg-primary"
                    : "w-2.5 bg-primary/30 hover:bg-primary/55"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            disabled={!canScrollNext}
            className="cta-compact cta-label min-w-[88px]"
          >
            다음
          </button>
        </nav>

      </motion.div>

      <div className="h-1 w-full shrink-0 bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
    </main>
  );
};

export default PlayScreen;
