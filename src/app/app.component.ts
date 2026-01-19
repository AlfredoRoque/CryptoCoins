import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppService } from './app.service';

interface Coin {
  id: string;
  name: string;
  symbol: string;
  image: string;
  current_price: number;
  price_change_percentage_24h: number;
  total_volume: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  coins: Coin[] = [];
  filteredCoins: Coin[] = [];
  titles: String[] = ["#", "Nombre", "Precio", "Cambio de Precio 24h", "Volumen total 24h"];

  busqueda = '';

  constructor(private appService: AppService) {}

  ngOnInit() {
    this.appService.getTokens().subscribe({
      next: res => {
        this.coins = res;
        this.filteredCoins = res;
      },
      error: err => console.error(err)
    });
  }

  buscar() {
    this.filteredCoins = this.coins.filter(c =>
      c.name.toLowerCase().includes(this.busqueda.toLowerCase()) ||
      c.symbol.toLowerCase().includes(this.busqueda.toLowerCase())
    );
  }
}
