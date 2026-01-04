import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Observable } from 'rxjs';

/**
 * Navbar Component - Navigation bar that appears on all pages
 * 
 * Features:
 * - Shows logo/brand name
 * - Navigation links (Home, Browse Outfits)
 * - User menu that changes based on login status:
 *   - If logged out: Shows "Login" and "Register" buttons
 *   - If logged in: Shows user name and "Logout" button
 * 
 * How it works:
 * - Uses AuthService to check if user is logged in
 * - Subscribes to currentUser$ observable to react to login/logout
 * - RouterLink for navigation (Angular's way of routing)
 */
@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit {
  // Observable to track current user (reacts to login/logout)
  currentUser$: Observable<any>;
  isLoggedIn = false;

  constructor(
    public authService: AuthService,
    private router: Router
  ) {
    // Get the observable from AuthService
    this.currentUser$ = this.authService.currentUser;
  }

  ngOnInit(): void {
    // Subscribe to user changes to update isLoggedIn flag
    this.authService.currentUser.subscribe(user => {
      this.isLoggedIn = !!user;
    });
  }

  /**
   * Handle logout
   * - Calls AuthService.logout() to clear token and user data
   * - Redirects to home page
   */
  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}

