import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
// TODO: Import RouterLink when outfit details page is created
// import { RouterLink } from '@angular/router';
import { OutfitService } from '../../services/outfit.service';
import { Outfit } from '../../models/outfit.model';

/**
 * Outfits Catalog Component - Displays all available outfits
 * 
 * How it works:
 * 1. On component initialization (ngOnInit), it calls OutfitService.getAllOutfits()
 * 2. The service makes an HTTP GET request to /api/outfits
 * 3. The HTTP interceptor automatically adds the JWT token (if logged in)
 * 4. Response is stored in the outfits array
 * 5. Template displays outfits in a grid layout
 * 
 * Features:
 * - Shows all available outfits
 * - Each outfit card shows: image, name, price, size, availability
 * - Clicking an outfit navigates to details page
 * - Loading state while fetching data
 * - Error handling if API fails
 */
@Component({
  selector: 'app-outfits',
  standalone: true,
  imports: [CommonModule], // TODO: Add RouterLink when outfit details page is created
  templateUrl: './outfits.component.html',
  styleUrl: './outfits.component.scss'
})
export class OutfitsComponent implements OnInit {
  outfits: Outfit[] = [];
  isLoading = true;
  error: string | null = null;

  constructor(private outfitService: OutfitService) {}

  ngOnInit(): void {
    this.loadOutfits();
  }

  /**
   * Load all outfits from the API
   */
  loadOutfits(): void {
    this.isLoading = true;
    this.error = null;

    this.outfitService.getAllOutfits().subscribe({
      next: (outfits) => {
        this.outfits = outfits;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading outfits:', err);
        this.error = 'Failed to load outfits. Please try again later.';
        this.isLoading = false;
      }
    });
  }
}

