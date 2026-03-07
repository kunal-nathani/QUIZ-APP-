import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { QuizService } from '../../services/quiz';

@Component({
  selector: 'app-start',
  imports: [],
  templateUrl: './start.html',
  styleUrl: './start.css',
})
export class StartComponent {
totalQuestions : number = 0;

  constructor(private quizService : QuizService,private router : Router){

     this.totalQuestions = this.quizService.getNoOfQuestions();

  }

  startQuiz(){
    this.router.navigate(['/quiz']);
  }


}
