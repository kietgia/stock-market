import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Stock } from './model/stock';
import { StockItemComponent } from './stock/stock-item/stock-item.component';
import { CreateStockComponent } from './create-stock/create-stock';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, StockItemComponent, CreateStockComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {

  stocks: Stock[] = [
    new Stock('ACB', 'ACB Bank', 26500, 26000, 'HOSE'),
    new Stock('VIC', 'Vingroup', 98000, 95000, 'HOSE')
  ];

  addStock(stock: Stock) {
    this.stocks.push(stock);
  }
}