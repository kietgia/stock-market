import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Stock } from '../model/stock';

@Component({
  selector: 'app-create-stock',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './create-stock.html',
  styleUrl: './create-stock.css'
})
export class CreateStockComponent {

  code = '';
  name = '';
  price!: number;
  exchange = '';

  @Output() stockCreated = new EventEmitter<Stock>();

  createStock(form: any) {

    if (form.invalid) return;

    const stock = new Stock(
      this.code,
      this.name,
      this.price,
      this.price,
      this.exchange
    );

    this.stockCreated.emit(stock);

    form.resetForm();
  }
}