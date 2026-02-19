import { CreateComidaDto, UpdateComidaDto } from './../../models/comida';
import { Component, inject, OnInit } from '@angular/core';
import { ComidasService } from '../../services/comidas.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { noContainsWord, requiredTrim } from '../../shared/validators';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-comida-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './comida-form.html',
  styleUrl: './comida-form.css',
})
export class ComidaForm implements OnInit {
  private comidasService = inject(ComidasService);
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  isLoading = false;
  isSaving = false;
  errorMsg = '';

  id: string | null = null;

  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, noContainsWord('sex'), requiredTrim, Validators.minLength(4)]],
    img: ['', [Validators.required, requiredTrim, Validators.minLength(7)]],
    type: ['', [Validators.required, requiredTrim, Validators.minLength(3)]],
    price: [0, [Validators.required, Validators.min(0)]],
    ingredientsText: ['', [Validators.required, requiredTrim]],
  });

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (!idParam) return; //pasa a new

    this.id = idParam;
    this.load(this.id);
  }

  private load(id: string) {
    this.isLoading = true;
    this.errorMsg = '';

    this.comidasService
      .getOne(id)
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: (c) => {
          this.form.patchValue({
            name: c.name,
            img: c.img,
            type: c.type,
            price: c.price,
            ingredientsText: c.ingredients.join(', '),
          });
        },
        error: () => (this.errorMsg = 'No se ha podido cargar la comida'),
      });
  }

  private parseIngredients(text: string): string[] {
    return text
      .split(/[\n]/g)
      .map((x) => x.trim())
      .filter((x) => x.length > 0);
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSaving = true;
    this.errorMsg = '';

    const raw = this.form.getRawValue();
    const ingredients = this.parseIngredients(raw.ingredientsText);

    if (ingredients.length === 0) {
      this.errorMsg = 'Ingredients es obligatorio';
      this.isSaving = false;
    }

    if (!this.id) {
      const dto: CreateComidaDto = {
        name: raw.name.trim(),
        img: raw.img.trim(),
        type: raw.type.trim(),
        price: Number(raw.price),
        ingredients,
      };

      this.comidasService
        .create(dto)
        .pipe(finalize(() => (this.isSaving = false)))
        .subscribe({
          next: () => this.router.navigate(['/comidas']),
          error: () => (this.errorMsg = 'No se ha podido crear la comida'),
        });
    } else {
      const dto: UpdateComidaDto = {
        name: raw.name.trim(),
        img: raw.img.trim(),
        type: raw.type.trim(),
        price: Number(raw.price),
        ingredients,
      };

      this.comidasService
      .update(this.id, dto)
      .pipe(finalize(() => this.isSaving = false))
      .subscribe({
        next: () => alert('Actualizado'),
        error: () => this.errorMsg = 'No se ha podido actualizar',
      })
    }
  }

  hasError(controlName: keyof typeof this.form.controls, error: string) {
    const c = this.form.controls[controlName];
    return c && c.touched && c.hasError(error);
  }
}
