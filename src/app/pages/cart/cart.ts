import { Component, inject } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-cart',
  imports: [RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  private cart = inject(CartService);

  get items() {
    return this.cart.getItems();
  }

  get total() {
    return this.cart.getTotal();
  }

  inc(id: string) {
    this.cart.inc(id);
  }

  dec(id: string) {
    this.cart.dec(id);
  }

  remove(id: string) {
    this.cart.remove(id);
  }

  clear() {
    this.cart.clear();
  }
}
