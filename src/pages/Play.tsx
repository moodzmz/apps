import { useRef } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import ConcubineCard from "@/components/ConcubineCard";
import { concubines, Concubine } from "@/data/concubines";
import { playSound, SOUNDS } from "@/lib/sounds";

const Play = () => {
  const navigate = useNavigate();
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleSelect = (concubine: Concubine) => {
    playSound(SOUNDS.click);
    if (concubine.isCorrect) {
      navigate("/adventure");
    } else {
      navigate("/gameover", { state: { name: concubine.name } });
    }
  };

  return (
    <div className="min-h-screen bg-background bg-imperial-pattern flex flex-col relative overflow-hidden">
      <div className="w-full h-1 bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex-1 flex flex-col justify-center">
        
        <div className="text-center sm:py-8 px-4 py-[24px]">
          <motion.p
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-primary text-2xl sm:text-3xl md:text-4xl text-shadow-gold mb-1 sm:mb-2">
            
            황제가 원하는 후궁은?
          </motion.p>
          <p className="text-muted-foreground text-xs sm:text-sm">
            신중히 선택하시오. 목숨이 아깝지 않다면...
          </p>
        </div>

        <div className="flex items-center">
          <div
            ref={scrollRef}
            className="flex gap-4 sm:gap-6 overflow-x-auto px-4 sm:px-8 pb-6 sm:pb-8 pt-2 sm:pt-4 snap-x snap-mandatory scrollbar-hide w-full"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
            
            {concubines.map((concubine, i) =>
            <motion.div
              key={concubine.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="snap-center">
              
                <ConcubineCard
                name={concubine.name}
                title={concubine.title}
                description={concubine.description}
                image={concubine.image}
                onClick={() => handleSelect(concubine)} />
              
              </motion.div>
            )}
          </div>
        </div>

        <p className="text-center text-muted-foreground/50 text-xs pb-4">
          ← 좌우로 스크롤하여 후궁을 살펴보세요 →
        </p>
      </motion.div>

      <div className="w-full h-1 bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
    </div>);

};

export default Play;