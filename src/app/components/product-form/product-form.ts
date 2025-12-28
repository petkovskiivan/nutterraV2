import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormArray } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css'
})
export class ProductFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private productService = inject(ProductService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  productForm!: FormGroup;
  isEditMode = false;
  productId?: number;

  ngOnInit(): void {
    this.initForm();
    console.log("TEST")
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.productId = +params['id'];
        this.loadProduct(this.productId);
      }
    });
  }

  initForm(): void {
    console.log("TEST")
    this.productForm = this.fb.group({
      name: ['', Validators.required],
      type: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(0)]],
      size: ['', Validators.required],
      description: ['', Validators.required],
      ingredients: this.fb.array([this.fb.control('')]),
      allergens: this.fb.array([this.fb.control('')]),
      nutritionPer100g: this.fb.group({
        calories: [0, Validators.required],
        protein: [0, Validators.required],
        fat: [0, Validators.required],
        carbs: [0, Validators.required],
        fiber: [0, Validators.required]
      }),
      inStock: [true],
      category: ['', Validators.required],
      image: ['', Validators.required]
    });
  }

  get ingredients(): FormArray {
    return this.productForm.get('ingredients') as FormArray;
  }

  get allergens(): FormArray {
    return this.productForm.get('allergens') as FormArray;
  }

  addIngredient(): void {
    this.ingredients.push(this.fb.control(''));
  }

  removeIngredient(index: number): void {
    this.ingredients.removeAt(index);
  }

  addAllergen(): void {
    this.allergens.push(this.fb.control(''));
  }

  removeAllergen(index: number): void {
    this.allergens.removeAt(index);
  }

  loadProduct(id: number): void {
    console.log("TEST")
    this.productService.getProduct(id).subscribe(product => {
      this.productForm.patchValue({
        name: product.name,
        type: product.type,
        price: product.price,
        size: product.size,
        description: product.description,
        nutritionPer100g: product.nutritionPer100g,
        inStock: product.inStock,
        category: product.category,
        image: product.image
      });

      this.ingredients.clear();
      product.ingredients.forEach(ing => this.ingredients.push(this.fb.control(ing)));

      this.allergens.clear();
      product.allergens.forEach(all => this.allergens.push(this.fb.control(all)));
    });
  }

  onSubmit(): void {
    if (this.productForm.valid) {
      const formValue = this.productForm.value;
      const product = {
        ...formValue,
        ingredients: formValue.ingredients.filter((i: string) => i.trim()),
        allergens: formValue.allergens.filter((a: string) => a.trim())
      };

      if (this.isEditMode && this.productId) {
        this.productService.updateProduct(this.productId, { ...product, id: this.productId }).subscribe(() => {
          this.router.navigate(['/products']);
        });
      } else {
        this.productService.addProduct(product).subscribe(() => {
          this.router.navigate(['/products']);
          console.log(product.id)
        });
      }
    }
  }

  cancel(): void {
    this.router.navigate(['/products']);
  }
}
