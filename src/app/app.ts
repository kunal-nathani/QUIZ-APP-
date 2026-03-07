import { Component, input, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('learning');
  username="";
  display = false;
  color = '';

    getUsername(event:Event){
    this.username  = (event.target as HTMLInputElement).value;
    }

    reset(){
      this.username = "";
    }

    getName(val:string){
      this.username = val;
      console.log(this.username);
    }

    show(){
      this.display=true;
    }

    hide(){
      this.display=false;
    }

    toggle(){
      this.display = !this.display;
    }

    changeColor(event:Event){
      this.color = (event.target as HTMLInputElement).value
      console.log(this.color);
    }

}
