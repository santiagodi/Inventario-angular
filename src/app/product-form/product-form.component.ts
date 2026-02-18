import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product } from '../app.component';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.css']
})
export class ProductFormComponent {

  showErrors: boolean = false;

  name: string = '';
  price: number = 0;

  @Output() productCreated = new EventEmitter<Product>();

  addProduct() {
  this.showErrors = true;

  if (this.name.trim() === '' || this.price <= 0) {
    return;
  }

  const newProduct = {
    id: Date.now(),
    name: this.name,
    price: this.price
  };

  this.productCreated.emit(newProduct);

  this.name = '';
  this.price = 0;
  this.showErrors = false;
}

}
