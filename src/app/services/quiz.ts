import { Injectable } from '@angular/core';
import { Question } from '../question.model';

@Injectable({
  providedIn: 'root',
})
export class QuizService {

 private questions: Question[] = [
    {
      id: 1,
      question: 'What is the main theme of Cyberpunk genre?',
      options: [
        'Medieval fantasy worlds',
        'High-tech future with low-life society',
        'Historical war stories',
        'Space exploration only'
      ],
      correctAnswer: 1
    },
    {
      id: 2,
      question: 'Which technology is commonly featured in Cyberpunk worlds?',
      options: [
        'Magic spells',
        'Cybernetic body implants',
        'Steam engines',
        'Stone weapons'
      ],
      correctAnswer: 1
    },
    {
      id: 3,
      question: 'What does the term "NetRunner" usually mean in Cyberpunk?',
      options: [
        'A robot soldier',
        'A hacker who enters cyberspace',
        'A drone operator',
        'A space pilot'
      ],
      correctAnswer: 1
    },
    {
      id: 4,
      question: 'What type of cities are common in Cyberpunk settings?',
      options: [
        'Small villages',
        'Futuristic neon megacities',
        'Ancient kingdoms',
        'Desert camps'
      ],
      correctAnswer: 1
    },
    {
      id: 5,
      question: 'Which element defines Cyberpunk aesthetics?',
      options: [
        'Bright medieval castles',
        'Neon lights and advanced technology',
        'Nature forests',
        'Tribal settlements'
      ],
      correctAnswer: 1
    },
    {
      id: 6,
      question: 'Cyberpunk stories usually focus on conflicts between:',
      options: [
        'Farmers and kings',
        'Corporations and rebels/hackers',
        'Animals and humans',
        'Aliens and dinosaurs'
      ],
      correctAnswer: 1
    },
    {
      id: 7,
      question: 'What is "cybernetic augmentation"?',
      options: [
        'Growing plants faster',
        'Enhancing the human body with machines',
        'Programming software',
        'Building robots'
      ],
      correctAnswer: 1
    }
  ];

  getNoOfQuestions(){
    return this.questions.length;
  }

  getQuestions(){
    return this.questions;
  }
}
