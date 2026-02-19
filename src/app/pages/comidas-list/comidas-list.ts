import { Component, inject, OnInit } from '@angular/core';
import { ComidasService } from '../../services/comidas.service';
import { Comida } from '../../models/comida';
import { catchError, finalize, map, of, tap } from 'rxjs';
import { RouterLink } from "@angular/router";
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-comidas-list',
  imports: [RouterLink],
  templateUrl: './comidas-list.html',
  styleUrl: './comidas-list.css',
})
export class ComidasList implements OnInit {
  private comidasService = inject(ComidasService);
  private cart = inject(CartService);

  isLoading = false;
  isDeleting = false;
  errorMsg = '';

  comidas: Comida[] = [];

  page = 1;
  pages = 1;
  total = 0;

  ngOnInit(): void {
    this.load();
  }

  private load() {
    this.isLoading = true;
    this.errorMsg = '';

    this.comidasService.getPaged(this.page).pipe(
      tap((res) => {
        this.pages = res.comidas.info.pages;
        this.total = res.comidas.info.total;
      }),
      map((res) => res.comidas.comidas),
      catchError(() => {
        this.errorMsg = 'No se han podido cargar las comidas';
        return of([] as Comida[]);
      }),
      finalize(() => (this.isLoading = false)),
    )
    .subscribe((list) => this.comidas = list);
  }

  nextPage() {
    if (this.page >= this.pages) return;
    this.page++;
    this.load();
  }

  prevPage() {
    if (this.page <= 1) return;
    this.page--;
    this.load();
  }

  add(c: Comida) {
    this.cart.add(c);
  }

  onDelete(c: Comida) {
    const ok = confirm('¿Seguro que quieres eliminar la comida?');
    if (!ok) return;

    this.isDeleting = true;
    this.errorMsg = '';

    this.comidasService
      .delete(c._id)
      .pipe(finalize(() => (this.isDeleting = false)))
      .subscribe({
        next: () => this.load(),
        error: () => (this.errorMsg = 'No se pudo eliminar la comida'),
      });
  }
}
