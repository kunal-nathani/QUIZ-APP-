import { Component } from '@angular/core';
import { Question } from '../../question.model';
import { Subscription, timer } from 'rxjs';
import { QuizService } from '../../services/quiz';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-quiz',
  imports: [CommonModule],
  templateUrl: './quiz.html',
  styleUrl: './quiz.css',
})
export class QuizComponent {

  questions: Question[] = [];
  index = 0;
  score = 0;

  selected : number | null = null;
  showAnswer = false;

  timeLeft = 60;
  sub !: Subscription;

  constructor(private quizService: QuizService, private router: Router) {}

  ngOnInit(){
    this.questions = this.quizService.getQuestions();
    this.startTimer();
  }

  startTimer(){
    this.sub = timer(0, 1000).subscribe(val => {
      this.timeLeft = 60 - val;
      if(this.timeLeft === 0){
        this.score --;
        this.next();
      }
    })
  }

  selectOption(i: number) {
    if (this.showAnswer) return;

    this.selected = i;
    this.showAnswer = true;

    if (i === this.questions[this.index].correctAnswer) {
      this.score++;
      console.log("Correct Answer");
    }
    console.log("Incorrect Answer");
    this.sub.unsubscribe();
  }

  next() {
    this.selected = null;
    this.showAnswer = false;
    this.timeLeft = 60;
    this.sub.unsubscribe();
    this.index++;

    if (this.index < this.questions.length) {
      this.startTimer();
    } else {
      this.router.navigate(['/result'], {
        state: { score: this.score }
      });
    }
  }


  ngOnDestroy(){
    if(this.sub) this.sub.unsubscribe();
  }
}
