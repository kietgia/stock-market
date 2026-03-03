import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Stock } from '../../model/stock';

@Component({
  selector: 'app-stock-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stock-item.component.html',
  styleUrl: './stock-item.component.css'
})
export class StockItemComponent {

  @Input() stock!: Stock;

  toggleFavorite() {
    this.stock.isFavorite = !this.stock.isFavorite;
  }

  isPositiveChange(): boolean {
    return this.stock.currentPrice > this.stock.previousPrice;
  }
}