import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

import { Stock } from './model/stock';
import { StockItemComponent } from './stock/stock-item/stock-item.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, StockItemComponent],
  templateUrl: './app.html'
})
export class AppComponent {

  stocks: Stock[] = [
    new Stock('Test Stock Company', 'TSC', 85, 80, 'NASDAQ'),
    new Stock('Another Stock Company', 'ASC', 75, 90, 'NYSE'),
    new Stock('Last Stock Company', 'LSC', 120, 110, 'HOSE')
  ];

  stockForm: FormGroup;

  constructor(private fb: FormBuilder) {

    this.stockForm = this.fb.group({
      name: ['', Validators.required],
      code: ['', Validators.required],
      price: [null, Validators.required]
    });

  }

  onSubmit() {

    if (this.stockForm.valid) {

      const formValue = this.stockForm.value;

      const newStock = new Stock(
        formValue.name,
        formValue.code,
        formValue.price,
        formValue.price,
        'NASDAQ'
      );

      this.stocks.push(newStock);

      this.stockForm.reset();
    }

  }

}