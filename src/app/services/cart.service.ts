import { Injectable } from '@angular/core';
import { CartItem } from '../models/cart-item';
import { Comida } from '../models/comida';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private items: CartItem[] = [];

  getItems(): CartItem[] {
    return this.items;
  }

  add(c: Comida) {
    const found = this.items.find(i => i.comida._id === c._id);
    if (found) found.qty++;
    else this.items.push({comida: c, qty: 1});
  }

  inc(id: string) {
    const item = this.items.find(i => i.comida._id === id);
    if (item) item.qty++;
  }

  dec(id: string) {
    const item = this.items.find(i => i.comida._id === id);
    if (!item) return;
    item.qty--;
    if (item.qty <= 0) this.remove(id);
  }

  remove(id: string) {
    this.items = this.items.filter(i => i.comida._id !== id);
  }

  clear() {
    this.items = [];
  }

  getTotal(): number {
    return this.items.reduce((sum, i) => sum + i.comida.price * i.qty, 0);
  }
}
