import { Component, OnInit } from '@angular/core';
import { Example } from '../services/example';
import { NgFor } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-drinks',
  imports: [NgFor],
  templateUrl: './drinks.html',
  styleUrl: './drinks.css',
})
export class Drinks implements OnInit {
  drinkList: any[] = [];
  message: string = '';
  selectedId: any;

  constructor(
    private service: Example,
    private router: Router,
    private activatedRoute: ActivatedRoute,
  ) { }

  ngOnInit(): void {
    this.service.getDrinks().subscribe({
      next: (data) => {
        this.drinkList = data;
      },
      error: (err) => {
        this.message = err.message;
      },
    });

    this.activatedRoute.paramMap.subscribe(params => {
      let id = params.get('id');
      if (id != null) this.selectedId = parseInt(id);
    });
  }

  onSelect(data: any): void {
    this.router.navigate(['/drinks', data.id]);
  }

  isSelected(d: any): boolean {
    return d.id === this.selectedId;
  } 
}
