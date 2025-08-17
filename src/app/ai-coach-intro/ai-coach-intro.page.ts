import { Component, OnInit } from '@angular/core';
import { faTimes } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-ai-coach-intro',
  templateUrl: './ai-coach-intro.page.html',
  styleUrls: ['./ai-coach-intro.page.scss'],
})
export class AiCoachIntroPage implements OnInit {
  faTimes = faTimes;

  constructor() { }

  ngOnInit() {
  }

  goBack() {
    window.history.back();
  }

}
