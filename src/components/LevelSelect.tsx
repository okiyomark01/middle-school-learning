import { motion } from 'motion/react';

type Props = {
  onSelect: (level: 'upper_primary' | 'junior_secondary') => void;
};

export default function LevelSelect({ onSelect }: Props) {
  const levels = [
    { id: 'upper_primary', label: 'Upper Primary' },
    { id: 'junior_secondary', label: 'Junior Secondary' }
  ] as const;

  return (
      <div className="mlearn-animated-bg relative flex-1 w-full h-full overflow-hidden bg-[#90d8d8] flex items-center justify-center p-6 sm:p-12
      before:content-[''] before:absolute before:-top-[10%] before:-left-[60%] sm:before:-left-[20%] before:w-[120%] sm:before:w-[60%] before:h-[120%] before:bg-white before:rounded-[50%] before:z-0
      after:content-[''] after:absolute after:-top-[20%] sm:after:-top-[40%] after:-right-[20%] sm:after:-right-[10%] after:w-[80%] sm:after:w-[60%] after:h-[60%] sm:after:h-[80%] after:bg-[#a8e6e6] after:rounded-[50%] after:z-0"
      >
        <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute top-8 sm:top-12 left-1/2 -translate-x-1/2 z-20 text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 tracking-tight whitespace-nowrap"
        >
          Select Your Level
        </motion.h1>

        <div className="relative z-10 flex flex-col justify-center gap-16 md:gap-24 w-full max-w-5xl h-[60vh] min-h-[350px] py-8 mt-8 sm:mt-0">
          {levels.map((level, index) => {
            let alignClass = 'self-start';
            if (index === 1) alignClass = 'self-start ml-[15%] md:ml-[30%]';

            return (
                <motion.button
                    key={level.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.15, duration: 0.6, ease: "easeOut" }}
                    onClick={() => onSelect(level.id)}
                    className={`whitespace-nowrap text-transparent [-webkit-text-stroke:1px_#1f2937] text-[10vw] sm:text-6xl md:text-7xl lg:text-[90px] font-sans font-light tracking-wide hover:text-gray-800 hover:[-webkit-text-stroke:0px] transition-all duration-300 ${alignClass}`}
                    style={{ lineHeight: 1.1 }}
                >
                  {level.label}
                </motion.button>
            );
          })}
        </div>
      </div>
  );
}
