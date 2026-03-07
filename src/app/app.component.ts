import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'task-11';

birthday = new Date(1990, 0, 1); // Example date
  childMessage: string = '';

  receiveMessage($event: string) {
    this.childMessage = $event;
  //   console.log('Received message from child:', $event);

}

}