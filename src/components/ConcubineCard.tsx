import { motion } from "framer-motion";

interface ConcubineCardProps {
  name: string;
  title: string;
  description: string;
  image: string;
  onClick: () => void;
}

const ConcubineCard = ({ name, title, description, image, onClick }: ConcubineCardProps) => {
  return (
    <motion.div
      whileTap={{ scale: 0.97 }}
      className="flex flex-col items-center cursor-pointer select-none w-[260px] sm:w-[280px] flex-shrink-0"
      onClick={onClick}>
      
      <div className="relative w-full overflow-hidden rounded-sm border-2 border-primary/40 hover:border-primary/80 transition-colors duration-300">
        {/* Gold corner ornaments */}
        <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-primary z-10" />
        <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-primary z-10" />
        <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-primary z-10" />
        <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-primary z-10" />

        <div className="aspect-[2/3] overflow-hidden">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
          
        </div>

        {/* Name overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background/95 via-background/60 to-transparent p-3 sm:p-4 pt-8 sm:pt-10">
          <p className="text-primary text-xl sm:text-2xl text-center text-shadow-gold">{name}</p>
          <p className="text-muted-foreground text-xs sm:text-xs text-center mt-1">{title}</p>
        </div>
      </div>

      <p className="text-muted-foreground text-xs text-center mt-2 sm:mt-3 leading-relaxed max-w-full px-2 my-[16px]">
        {description}
      </p>
    </motion.div>);

};

export default ConcubineCard;