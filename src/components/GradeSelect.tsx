import { motion } from 'motion/react';

type Props = {
    level: 'upper_primary' | 'junior_secondary';
    onSelect: (grade: number) => void;
    onBack: () => void;
};

export default function GradeSelect({ level, onSelect}: Props) {
    const grades = level === 'upper_primary' ? [4, 5, 6] : [7, 8, 9];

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
                Select Your Grade
            </motion.h1>

            <div className="relative z-10 flex flex-col justify-between w-full max-w-5xl h-[60vh] min-h-[350px] py-8 mt-8 sm:mt-0">
                {grades.map((grade, index) => {
                    let alignClass = 'self-start';
                    if (index === 1) alignClass = 'self-start ml-[15%] md:ml-[25%]';
                    if (index === 2) alignClass = 'self-start ml-[30%] md:ml-[50%]';

                    return (
                        <motion.button
                            key={grade}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.15, duration: 0.6, ease: "easeOut" }}
                            onClick={() => onSelect(grade)}
                            className={`whitespace-nowrap text-transparent [-webkit-text-stroke:1px_#1f2937] text-[13vw] sm:text-7xl md:text-8xl lg:text-[110px] font-sans font-light tracking-wide hover:text-gray-800 hover:[-webkit-text-stroke:0px] transition-all duration-300 ${alignClass}`}
                            style={{ lineHeight: 1.1 }}
                        >
                            {grade}th Grade
                        </motion.button>
                    );
                })}
            </div>
        </div>
    );
}
