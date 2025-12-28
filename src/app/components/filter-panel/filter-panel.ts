import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSliderModule } from '@angular/material/slider';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FilterService } from '../../services/filter';
import { FilterState } from '../../models/product';

@Component({
  selector: 'app-filter-panel',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatExpansionModule,
    MatCheckboxModule,
    MatSliderModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule
  ],
  templateUrl: './filter-panel.html',
  styleUrl: './filter-panel.css'
})
export class FilterPanelComponent implements OnInit {

  private filterService = inject(FilterService);
  
  filters: FilterState = {
    search: '',
    nutType: [],
    category: [],
    priceRange: { min: 0, max: 20 },
    inStock: null
  };

  nutTypes = ['peanut', 'almond', 'cashew', 'walnut', 'mixed'];
  categories = ['Classic', 'Premium', 'Organic'];

ngOnInit(): void {
  this.filterService.filters$.subscribe(filters => {
    this.filters = { ...filters };
  });
}


  onSearchChange() {
    this.filterService.updateFilters({ search: this.filters.search });
  }

  onNutTypeChange(type: string, checked: boolean) {
    if (checked) {
      this.filters.nutType.push(type);
    } else {
      this.filters.nutType = this.filters.nutType.filter(t => t !== type);
    }
    this.filterService.updateFilters({ nutType: this.filters.nutType });
  }

  onCategoryChange(category: string, checked: boolean) {
    if (checked) {
      this.filters.category.push(category);
    } else {
      this.filters.category = this.filters.category.filter(c => c !== category);
    }
    this.filterService.updateFilters({ category: this.filters.category });
  }

  onPriceChange() {
    this.filterService.updateFilters({ priceRange: this.filters.priceRange });
  }

  onStockChange(value: boolean | null) {
    this.filters.inStock = value;
    this.filterService.updateFilters({ inStock: value });
  }

  resetFilters() {
    this.filterService.resetFilters();
  }

  isNutTypeChecked(type: string): boolean {
    return this.filters.nutType.includes(type);
  }

  isCategoryChecked(category: string): boolean {
    return this.filters.category.includes(category);
  }
}
