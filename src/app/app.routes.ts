import { Routes } from '@angular/router';
import { StartComponent } from './components/start/start';
import { ResultComponent } from './components/result/result';
import { QuizComponent } from './components/quiz/quiz';

export const routes: Routes = [
  { path:'' ,component: StartComponent },
  { path: 'quiz',component: QuizComponent },
  { path: 'result',component: ResultComponent}
];
