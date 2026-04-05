import { motion } from 'motion/react';

type Props = {
    grade: number;
    onSelect: (term: number) => void;
    onBack: () => void;
};

export default function TermSelect({onSelect}: Props) {
    const terms = [1, 2, 3];

    return (
        <div className="mlearn-page-container mlearn-center-content">
            <h1 className="mlearn-page-title">Select Term</h1>
            <div className="mlearn-grid-list">
                {terms.map((term, index) => (
                    <motion.button
                        key={term}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => onSelect(term)}
                        className="mlearn-card-btn mlearn-card-btn-between"
                    >
                        <span className="mlearn-card-title">Term {term}</span>
                        <div className="mlearn-arrow-icon">
                            →
                        </div>
                    </motion.button>
                ))}
            </div>
        </div>
    );
}
