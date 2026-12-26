import { Component, computed, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatCard, MatCardActions, MatCardContent, MatCardHeader, MatCardSubtitle, MatCardTitle } from '@angular/material/card';

@Component({
  imports: [MatCard, MatCardHeader, MatCardContent, MatCardTitle, MatCardSubtitle, MatCardActions, MatButton],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Excuse 0 Generator');

  private excuses: Array<string> = [];
  private _excuse = signal("Generate the excuse to tell.");
  get excuse() {
    return this._excuse.asReadonly();
  }

  constructor() {
    this.initExcuses();
  }

  public generateExcuse = () => this.setExcuse(Math.floor(Math.random() * this.excuses.length))

  private setExcuse = (idx: number) => {
    this._excuse.update(
      () => this.excuses[idx] || "No Excuse Found !"
    );
  }

  private initExcuses = () => {
    this.excuses = [
      "Lames",
      "My laptop is updating will update you in sometime",
    ];
  }
}
