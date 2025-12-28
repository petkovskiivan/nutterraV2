import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { Product, FilterState } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/products';
  private productsSubject = new BehaviorSubject<Product[]>([]);
  public products$ = this.productsSubject.asObservable();

  constructor() {
    this.loadProducts();
  }

  loadProducts(): void {
    this.http.get<Product[]>(this.apiUrl).subscribe(products => {
      this.productsSubject.next(products);
    });
  }

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);
  }

  getProduct(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }

  addProduct(product: Product): Observable<Product> {
    return this.http.post<Product>(this.apiUrl, product);
  }

  updateProduct(id: number, product: Product): Observable<Product> {
    return this.http.put<Product>(`${this.apiUrl}/${id}`, product);
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  filterProducts(filters: FilterState): Observable<Product[]> {
    let query = '';
    if (filters.search) query += `name_like=${filters.search}&`;
    if (filters.nutType.length) query += `type=${filters.nutType.join('|')}&`;
    if (filters.category.length) query += `category=${filters.category.join('|')}&`;
    if (filters.priceRange.min) query += `price_gte=${filters.priceRange.min}&`;
    if (filters.priceRange.max) query += `price_lte=${filters.priceRange.max}&`;
    if (filters.inStock !== null) query += `inStock=${filters.inStock}&`;
    return this.http.get<Product[]>(`${this.apiUrl}?${query}`);
  }
}
