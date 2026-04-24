import React from 'react';
import * as LucideIcons from 'lucide-react';
import { BookOpen } from 'lucide-react';
import type { Subject } from '../types/types';
import { rawData } from './data-source';

export const subjects: Subject[] = rawData.map(subject => {
  const IconComponent = (LucideIcons[subject.iconName as keyof typeof LucideIcons] as React.ElementType) || BookOpen;

  return {
    id: subject.id,
    title: subject.title,
    icon: IconComponent,
    color: subject.color,
    topics: subject.topics.map((t) => ({
      id: `${subject.id}-g${t.grade}-t1`,
      title: t.title,
      grade: t.grade,
      term: 1,
      description: t.desc,
      subTopics: t.subTopics,
      content: (
          <div className="space-y-4 text-gray-800">
            <div className="prose prose-blue max-w-none">
              <p className="leading-tight text-xl md:text-2xl font-cormorant">{t.text}</p>
              {t.subTopics && t.subTopics.map((sub) => (
                  <div key={sub.id} id={sub.id} className="mt-0 rounded-2xl px-4 py-1 -mx-4 transition-colors duration-1000">
                    <h3 className="text-xl md:text-2xl font-bold text-gray-900 !mt-4 mb-2 font-cormorant">{sub.title}</h3>
                    <p className="leading-tight text-xl md:text-2xl indent-8 font-cormorant !mb-2">{sub.text}</p>
                  </div>
              ))}
            </div>
            <div className="bg-blue-50 py-1.5 px-3 rounded-lg border border-blue-100 mt-4 shadow-sm">
              <p className="font-bold text-blue-800 mb-0 flex items-center gap-1.5 text-sm">
                <BookOpen className="w-4 h-4" />
                Study Note
              </p>
              <p className="text-blue-900 text-sm mt-0.5">Revision question is based on Notes</p>
            </div>
          </div>
      ),
      quiz: t.qs.map((q, qIndex) => ({
        id: `q${qIndex + 1}`,
        text: q.text,
        options: q.options,
        correctAnswerIndex: q.correctAnswerIndex,
        explanation: q.explanation
      }))
    }))
  };
});
