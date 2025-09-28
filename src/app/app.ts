import { Component, signal } from '@angular/core';
import { MyService } from './my-service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})

export class App {
  data: string[];
    newItem: string = '';
  constructor(private myService: MyService) {
    this.data = myService.getData();
  }
  addItem() {
    this.myService.addData(this.newItem);
    this.newItem;
  }
}
