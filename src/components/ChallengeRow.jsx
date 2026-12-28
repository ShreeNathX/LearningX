import React from 'react';
import { CheckCircle2, Circle, Star } from 'lucide-react';
import { TRACKS } from '../data/categories';

export function ChallengeRow({ question, number, solved, starred, onOpen, onStar }) {
  const difficultyColor = {
    Easy: 'text-emerald-400',
    Medium: 'text-amber-400',
    Hard: 'text-rose-400'
  }[question.difficulty];

  return (
    <div className="relative grid grid-cols-[1.25rem_minmax(0,1fr)_4rem_2rem] items-center gap-2 px-3 py-3 hover:bg-slate-800/60 sm:grid-cols-[1.5rem_minmax(0,1fr)_5rem_10rem_2rem] sm:gap-4 sm:px-4">
      <span aria-label={solved ? 'Solved' : 'Not solved'}>
        {solved ? <CheckCircle2 className="h-5 w-5 text-emerald-400" /> : <Circle className="h-4 w-4 text-slate-600" />}
      </span>
      <div className="min-w-0">
        <button type="button" onClick={onOpen} className="text-left text-sm font-medium text-slate-100 hover:text-cyan-300 focus-visible:outline focus-visible:outline-cyan-400">
          <span className="mr-2 text-slate-500">{number}.</span>{question.title}
        </button>
        <p className="mt-1 text-[11px] text-slate-500 sm:hidden">{question.topic}</p>
      </div>
      <span className={'text-xs font-medium ' + difficultyColor}>{question.difficulty}</span>
      <span className="hidden min-w-0 text-xs text-slate-400 sm:block">
        {question.topic}
        <span className="mt-0.5 block text-[10px] text-slate-500">{TRACKS.find((track) => track.id === question.track)?.name}</span>
      </span>
      <button type="button" onClick={onStar} aria-label={starred ? 'Remove bookmark' : 'Bookmark question'} aria-pressed={starred} className="rounded p-1 text-slate-500 hover:text-amber-400">
        <Star className={'h-4 w-4 ' + (starred ? 'fill-amber-400 text-amber-400' : '')} />
      </button>
    </div>
  );
}
