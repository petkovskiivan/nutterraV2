import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { FilterState } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class FilterService {
  private filtersSubject = new BehaviorSubject<FilterState>({
    search: '',
    nutType: [],
    category: [],
    priceRange: { min: 0, max: 20 },
    inStock: null
  });
  
  public filters$ = this.filtersSubject.asObservable();  // ← NO parentheses here!

  updateFilters(filters: Partial<FilterState>): void {
    const current = this.filtersSubject.value;
    this.filtersSubject.next({ ...current, ...filters });
  }

  resetFilters(): void {
    this.filtersSubject.next({
      search: '',
      nutType: [],
      category: [],
      priceRange: { min: 0, max: 20 },
      inStock: null
    });
  }
}
