import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Stock } from '../model/stock';

@Component({
  selector: 'app-create-stock',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './create-stock.html',
  styleUrls: ['./create-stock.css']
})
export class CreateStockComponent {
  // Khai báo biến để khớp với [(ngModel)] trong HTML bài 3
  public name: string = '';
  public code: string = '';
  public price: number = 0;
  public exchange: string = 'NASDAQ';

  @Output() private stockCreated = new EventEmitter<Stock>();

  // Hàm xử lý khi nhấn Create
  createStock(stockForm: any) {
    if (stockForm.valid) {
      const newStock: Stock = {
        name: this.name,
        code: this.code,
        price: this.price,
        previousPrice: this.price,
        exchange: this.exchange,
        favorite: false
      };
      
      this.stockCreated.emit(newStock); // Gửi dữ liệu ra AppComponent
      stockForm.resetForm(); // Xóa sạch form
      this.exchange = 'NASDAQ'; // Đặt lại sàn mặc định
    }
  }
}