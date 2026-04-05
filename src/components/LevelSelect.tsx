import { motion } from 'motion/react';
import { BookOpen, GraduationCap } from 'lucide-react';

type Props = {
  onSelect: (level: 'upper_primary' | 'junior_secondary') => void;
};

export default function LevelSelect({ onSelect }: Props) {
  return (
      <div className="mlearn-page-container mlearn-center-content">
        <h1 className="mlearn-page-title">Select Level</h1>
        <div className="mlearn-grid-list">
          <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={() => onSelect('upper_primary')}
              className="mlearn-card-btn"
          >
            <div className="mlearn-icon-box mlearn-blue">
              <BookOpen size={32} />
            </div>
            <div>
              <h2 className="mlearn-card-title">Upper Primary</h2>
              <p className="mlearn-card-subtitle">Grades 4, 5, and 6</p>
            </div>
          </motion.button>

          <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              onClick={() => onSelect('junior_secondary')}
              className="mlearn-card-btn"
          >
            <div className="mlearn-icon-box mlearn-purple">
              <GraduationCap size={32} />
            </div>
            <div>
              <h2 className="mlearn-card-title">Junior Secondary</h2>
              <p className="mlearn-card-subtitle">Grades 7, 8, and 9</p>
            </div>
          </motion.button>
        </div>
      </div>
  );
}
