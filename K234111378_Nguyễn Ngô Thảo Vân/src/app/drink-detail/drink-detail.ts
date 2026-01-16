import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-drink-detail',
  imports: [],
  templateUrl: './drink-detail.html',
  styleUrl: './drink-detail.css',
})
export class DrinkDetail implements OnInit {
  selectedId: any

  constructor(private activatedRoute: ActivatedRoute, private router: Router){}

  ngOnInit(): void {
      this.activatedRoute.paramMap.subscribe((param) => {
        let id = param.get('id')
        if (id != null) this.selectedId = parseInt(id)
      })
    
  }

  goBack(): void {
    this.router.navigate(['/drinks',{id: this.selectedId}])
  }
}
