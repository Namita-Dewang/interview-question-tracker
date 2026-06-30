import { Pipe, PipeTransform } from '@angular/core';

import { Difficulty } from '../../core/models/question.model';

@Pipe({
  name: 'difficultyColor',
})
export class DifficultyColorPipe implements PipeTransform {
  private readonly colors: Record<Difficulty, string> = {
    Easy: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    Medium: 'bg-amber-100 text-amber-700 border-amber-200',
    Hard: 'bg-rose-100 text-rose-700 border-rose-200',
  };

  transform(difficulty: Difficulty): string {
    return this.colors[difficulty];
  }
}
