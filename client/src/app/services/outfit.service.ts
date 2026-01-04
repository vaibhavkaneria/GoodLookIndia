import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Outfit, CreateOutfitRequest } from '../models/outfit.model';
import { environment } from '../../environments/environment';

/**
 * OutfitService - Handles all API calls related to outfits
 * 
 * This service provides methods to:
 * - Get all outfits
 * - Get a single outfit by ID
 * - Create a new outfit (admin only)
 * 
 * The HTTP interceptor automatically adds the JWT token to these requests
 */
@Injectable({
  providedIn: 'root'
})
export class OutfitService {
  private apiUrl = `${environment.apiUrl}/outfits`;

  constructor(private http: HttpClient) {}

  /**
   * Get all outfits from the API
   * @returns Observable of Outfit array
   */
  getAllOutfits(): Observable<Outfit[]> {
    return this.http.get<Outfit[]>(this.apiUrl);
  }

  /**
   * Get a single outfit by ID
   * @param id - The outfit ID
   * @returns Observable of Outfit
   */
  getOutfitById(id: string): Observable<Outfit> {
    return this.http.get<Outfit>(`${this.apiUrl}/${id}`);
  }

  /**
   * Create a new outfit (admin only)
   * @param outfit - The outfit data to create
   * @returns Observable of created Outfit
   */
  createOutfit(outfit: CreateOutfitRequest): Observable<Outfit> {
    return this.http.post<Outfit>(this.apiUrl, outfit);
  }
}

