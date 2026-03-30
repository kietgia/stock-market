import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Stock } from './model/stock';
import { CreateStockComponent } from './create-stock/create-stock';
import { StockItemComponent } from './stock/stock-item/stock-item.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, CreateStockComponent, StockItemComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  public stocks: Stock[] = [
    { name: 'Test Stock Company', code: 'TSC', price: 85, previousPrice: 80, exchange: 'NASDAQ', favorite: false },
    { name: 'Another Stock Company', code: 'ASC', price: 75, previousPrice: 90, exchange: 'NYSE', favorite: false }
  ];

  onNewStockCreated(stock: Stock) {
    this.stocks.push(stock);
  }
}