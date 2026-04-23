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
              <p className="leading-relaxed text-lg">{t.text}</p>
              {t.subTopics && t.subTopics.map((sub) => (
                  <div key={sub.id} id={sub.id} className="mt-8">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{sub.title}</h3>
                    <p className="leading-relaxed text-lg indent-8">{sub.text}</p>
                  </div>
              ))}
            </div>
            <div className="bg-blue-50 p-5 rounded-xl border border-blue-100 mt-6 shadow-sm">
              <p className="font-bold text-blue-800 mb-2 flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                Study Note
              </p>
              <p className="text-blue-900">Read the text above carefully. All the questions in the revision quiz are directly based on the facts provided in these notes.</p>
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
