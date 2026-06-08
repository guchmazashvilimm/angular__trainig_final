import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ShellSidebar } from './shell/shell-sidebar/shell-sidebar';
import { ShellHeader } from './shell/shell-header/shell-header';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ShellSidebar, ShellHeader],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  protected readonly title = signal('Angular_Training_Final');

}
