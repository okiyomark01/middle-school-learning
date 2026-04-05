import type { Topic } from '../types/types';
import { motion } from 'motion/react';
import { ArrowLeft, BookOpen, BrainCircuit } from 'lucide-react';

type Props = {
  topic: Topic;
  onBack: () => void;
  onStartQuiz: () => void;
};

export default function TopicDetail({ topic, onBack, onStartQuiz }: Props) {
  return (
      <div className="mlearn-detail-container">
        <div className="mlearn-detail-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button
              onClick={onBack}
              className="mlearn-btn-back"
              style={{marginBottom: 0}}
          >
            <ArrowLeft size={20} />
            <span className="mlearn-back-text">Back to Topics</span>
          </button>
          <div className="mlearn-detail-tag" style={{ marginBottom: 0, fontSize: '0.75rem' }}>
            <BookOpen size={18} />
            <span>Learning Material</span>
          </div>
        </div>

        <div className="mlearn-detail-content">
          <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mlearn-detail-content-inner"
          >
            <h1 className="mlearn-detail-title" style={{ marginBottom: '1.5rem' }}>{topic.title}</h1>

            <div className="mlearn-detail-prose">
              {topic.content}
            </div>
          </motion.div>
        </div>

        <div className="mlearn-detail-footer">
          <div className="mlearn-detail-footer-inner">
            <button
                onClick={onStartQuiz}
                className="mlearn-btn-primary"
            >
              <BrainCircuit size={20} />
              <span>Take Revision Quiz</span>
            </button>
          </div>
        </div>
      </div>
  );
}
