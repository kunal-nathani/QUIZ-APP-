import { Component, computed, signal } from '@angular/core';
import { Router } from '@angular/router';
import { QuizService } from '../../services/quiz';

@Component({
  selector: 'app-result',
  imports: [],
  templateUrl: './result.html',
  styleUrl: './result.css',
})
export class ResultComponent {
  totalQuestions: number;

   score = signal<number>(history.state.score ?? 0);

    percentage = computed(() =>
    Math.round((this.score() / this.totalQuestions) * 100)
  );

  performanceMessage = computed(() => {
    const p = this.percentage();

    if (p === 100) return 'Perfect score! 🚀';
    if (p >= 75) return 'Excellent work 💪';
    if (p >= 50) return 'Good effort 👍';
    return 'Keep practicing 😊';
  });

constructor(private router: Router,private quizService:QuizService) {
    this.totalQuestions = this.quizService.getNoOfQuestions();
  }

  restart() {
    this.router.navigate(['/']);
  }

}
