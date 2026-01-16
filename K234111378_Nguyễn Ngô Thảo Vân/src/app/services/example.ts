import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { iDrink } from '../interfaces/drink';
import { Observable, retry, catchError,throwError } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class Example {
  url: string = './assets/data/drinks.json'
  constructor(private _http: HttpClient) {}

  getDrinks(): Observable<iDrink[]> {
    return this._http
    .get<iDrink[]>(this.url)
    .pipe(retry(2),catchError(this.handleError))
  }
  // getSelectedDrink(id: number): Observable<iDrink>{}
  
  handleError(error: HttpErrorResponse) {
    return throwError(() => new Error(error.message))
  }
}
