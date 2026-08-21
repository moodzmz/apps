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
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-background bg-imperial-pattern">
      <div className="w-full h-1 bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-1 flex-col justify-center"
      >
        <div className="px-4 pb-8 pt-10 text-center sm:pb-10 sm:pt-14">
          <motion.p
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="mb-3 text-3xl text-primary text-shadow-gold sm:text-4xl md:text-5xl"
          >
            황제가 원하는 후궁은?
          </motion.p>
          <p className="text-sm text-muted-foreground sm:text-base">
            폐하께서 마음에 둔 이는 누구일꼬...
          </p>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-4 bg-gradient-to-r from-background/70 to-transparent sm:w-8" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-4 bg-gradient-to-l from-background/70 to-transparent sm:w-8" />

          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex touch-pan-y px-2 pb-1 pt-3 sm:px-6 lg:px-10">
              {concubines.map((concubine, i) => (
                <motion.div
                  key={concubine.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="flex min-w-0 shrink-0 basis-[76%] justify-center px-2 sm:basis-[360px] sm:px-4 lg:basis-[400px]"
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

        <div className="mt-8 flex items-center justify-center gap-3 px-4 pb-9 sm:mt-10 sm:pb-12">
          <button
            type="button"
            onClick={handlePrev}
            disabled={!canScrollPrev}
            className="cta-label min-w-[88px] border border-primary/35 px-4 py-2 text-sm text-primary transition-colors hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-35 sm:text-base"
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
            className="cta-label min-w-[88px] border border-primary/35 px-4 py-2 text-sm text-primary transition-colors hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-35 sm:text-base"
          >
            다음
          </button>
        </div>

      </motion.div>

      <div className="w-full h-1 bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
    </div>
  );
};

export default PlayScreen;
