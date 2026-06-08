import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-shell-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './shell-sidebar.html',
  styleUrls: ['./shell-sidebar.scss']
})
export class ShellSidebar implements OnInit {
  profileName = 'User';

  ngOnInit(): void {
    this.loadUserProfile();
  }

  private loadUserProfile(): void {
    if (typeof window === 'undefined') {
      return;
    }

    try {
      const stored = localStorage.getItem('currentUser');
      if (stored) {
        const user = JSON.parse(stored) as {
          name?: string;
          firstName?: string;
          lastName?: string;
          user?: string;
          userName?: string;
          username?: string;
          email?: string;
          loginUsername?: string;
        };

        if (user.name) {
          this.profileName = user.name;
        } else if (user.firstName && user.lastName) {
          this.profileName = `${user.firstName} ${user.lastName}`;
        } else if (user.firstName) {
          this.profileName = user.firstName;
        } else if (user.loginUsername) {
          this.profileName = user.loginUsername;
        } else if (user.user) {
          this.profileName = user.user;
        } else if (user.userName) {
          this.profileName = user.userName;
        } else if (user.username) {
          this.profileName = user.username;
        } else if (user.email) {
          this.profileName = user.email;
        }
      }
    } catch (error) {
      console.error('Error loading user profile:', error);
      this.profileName = 'User';
    }
  }
}
