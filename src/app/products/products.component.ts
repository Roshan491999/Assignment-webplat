import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html'
})
export class ProductsComponent implements OnInit {
  products: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<any>('https://dummyjson.com/products').subscribe(res => {
      this.products = res.products;
    });
  }

  sortPriceAsc() {
    this.products.sort((a, b) => a.price - b.price);
  }

  sortPriceDesc() {
    this.products.sort((a, b) => b.price - a.price);
  }
}

