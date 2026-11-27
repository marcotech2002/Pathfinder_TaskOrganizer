import { Component } from '@angular/core';
import { MenubarComponent } from '../menubar/menubar.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-main',
  imports: [
    RouterOutlet,
    MenubarComponent
  ],
  templateUrl: './main.component.html',
  styleUrl: './main.component.scss'
})
export class MainComponent {

}
