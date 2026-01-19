import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AppService {

  private apiUrl =
    'https://api.coingecko.com/api/v3/coins/markets?vs_currency=mxn&order=market_cap_desc&per_page=100&page=1';

  constructor(private http: HttpClient) {}

  getTokens(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}
