import { motion } from "framer-motion";

interface ConcubineCardProps {
  name: string;
  title: string;
  image: string;
  status?: string;
  grayscale?: boolean;
  onClick: () => void;
}

const ConcubineCard = ({
  name,
  title,
  image,
  status,
  grayscale = false,
  onClick,
}: ConcubineCardProps) => {
  return (
    <motion.div
      whileTap={{ scale: 0.97 }}
      className="flex w-full max-w-[280px] cursor-pointer flex-col items-center select-none sm:max-w-[300px]"
      onClick={onClick}
    >
      <div className="relative w-full overflow-hidden rounded-sm border-2 border-primary/40 transition-colors duration-300 hover:border-primary/80">
        {/* Gold corner ornaments */}
        <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-primary z-10" />
        <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-primary z-10" />
        <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-primary z-10" />
        <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-primary z-10" />

        {status && (
          <div className="absolute left-3 top-3 z-10 rounded-sm border border-primary/20 bg-background/55 px-2 py-1 backdrop-blur-[1px]">
            <p className="text-[11px] tracking-[0.18em] text-muted-foreground sm:text-xs">
              {status}
            </p>
          </div>
        )}

        <div className="aspect-[2/3] overflow-hidden">
          <img
            src={image}
            alt={name}
            className={`w-full h-full object-cover transition-transform duration-500 hover:scale-110 ${
              grayscale ? "grayscale contrast-110 brightness-90" : ""
            }`}
          />
        </div>

        {/* Name overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background/95 via-background/60 to-transparent p-3 sm:p-4 pt-8 sm:pt-10">
          <h2 className="type-section-title text-center text-primary text-shadow-gold">
            {name}
          </h2>
          <p className="type-body-sm mt-1 line-clamp-2 text-center text-muted-foreground">
            {title}
          </p>
        </div>
      </div>

    </motion.div>
  );
};

export default ConcubineCard;
