import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-authentication',
  imports: [RouterModule],
  templateUrl: './authentication.component.html',
  styleUrl: './authentication.component.scss'
})
export class AuthenticationComponent {
  phrases = [
    'More focus on what matters!',
    'Your day, organized your way!',
    'Small steps. Meaningful progress!',
    'Bring your tasks into focus!',
  ];

  phraseIndex = 0;
  showSlogan = true;

  private timerId?: ReturnType<typeof setTimeout>;

  ngOnInit(): void {
    this.scheduleNextPhrase();
  }

  ngOnDestroy(): void {
    if (this.timerId) {
      clearTimeout(this.timerId);
    }
  }

  private scheduleNextPhrase(): void {
    this.timerId = setTimeout(() => {
      this.showSlogan = false;

      this.timerId = setTimeout(() => {
        this.phraseIndex = (this.phraseIndex + 1) % this.phrases.length;
        this.showSlogan = true;
        this.scheduleNextPhrase();
      }, 50);
    }, 7500);
  }
}
