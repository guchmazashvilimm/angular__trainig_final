import { Component } from '@angular/core';
import { ShellSidebar } from '../shell-sidebar/shell-sidebar';
import { ClientHeader } from '../client-header/client-header';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { ShellHeader } from '../shell-header/shell-header';

@Component({
  selector: 'app-shell-layout',
  imports: [CommonModule,  ShellSidebar, RouterOutlet, ShellHeader],
  templateUrl: './shell-layout.html',
  styleUrls: ['./shell-layout.scss'],
})
export class ShellLayout {

}
