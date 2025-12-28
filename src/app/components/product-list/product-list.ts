import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product';
import { FilterService } from '../../services/filter';
import { Product } from '../../models/product';
import { ProductCardComponent } from '../product-card/product-card';
import { FilterPanelComponent } from '../filter-panel/filter-panel';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, ProductCardComponent, FilterPanelComponent, MatProgressSpinnerModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductListComponent implements OnInit {
  private productService = inject(ProductService);
  private filterService = inject(FilterService);
  
  products: Product[] = [];
  filteredProducts: Product[] = [];
  loading = true;

  ngOnInit(): void {
    this.loadProducts();
    
    this.filterService.filters$.subscribe(filters => {
      this.applyFilters(filters);
    });
  }

  loadProducts(): void {
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.products = products;
        this.filteredProducts = products;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading products:', error);
        this.loading = false;
      }
    });
  }

  applyFilters(filters: any): void {
    this.filteredProducts = this.products.filter(product => {
      // Search filter
      if (filters.search && !product.name.toLowerCase().includes(filters.search.toLowerCase())) {
        return false;
      }
      
      // Nut type filter
      if (filters.nutType.length > 0 && !filters.nutType.includes(product.type)) {
        return false;
      }
      
      // Category filter
      if (filters.category.length > 0 && !filters.category.includes(product.category)) {
        return false;
      }
      
      // Price range filter
      if (product.price < filters.priceRange.min || product.price > filters.priceRange.max) {
        return false;
      }
      
      // Stock filter
      if (filters.inStock !== null && product.inStock !== filters.inStock) {
        return false;
      }
      
      return true;
    });
  }
}
