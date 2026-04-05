import { motion } from 'motion/react';

type Props = {
    level: 'upper_primary' | 'junior_secondary';
    onSelect: (grade: number) => void;
    onBack: () => void;
};

export default function GradeSelect({ level, onSelect}: Props) {
    const grades = level === 'upper_primary' ? [4, 5, 6] : [7, 8, 9];

    return (
        <div className="mlearn-page-container mlearn-center-content">
            <h1 className="mlearn-page-title">Select Grade</h1>
            <div className="mlearn-grid-list">
                {grades.map((grade, index) => (
                    <motion.button
                        key={grade}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => onSelect(grade)}
                        className="mlearn-card-btn mlearn-card-btn-between"
                    >
                        <span className="mlearn-card-title">Grade {grade}</span>
                        <div className="mlearn-arrow-icon">
                            →
                        </div>
                    </motion.button>
                ))}
            </div>
        </div>
    );
}
