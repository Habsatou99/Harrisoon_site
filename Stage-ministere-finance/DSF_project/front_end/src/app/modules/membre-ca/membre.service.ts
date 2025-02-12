import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MembreService {
  private urlComplement = "http://localhost:4200"

  private apiUrl = '/dsf/conseil';


  constructor(private http: HttpClient) { }
  getById(id : number): Observable<any> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.get<any>(url);
  }

  save(membre: any): Observable<any> {
    /*const httpOptions = {
     
    };*/

    return this.http.post<any>(this.apiUrl, membre)
      .pipe(
        catchError(this.handleError)
      );
  }

  private handleError(error: any) {
    console.error('Erreur lors de la requête : ', error);
    return throwError(() => new Error('Erreur lors de la requête. Veuillez réessayer.'));
  }
  getMembres(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  updateUser(id: string, membre: any): Observable<any> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.put<any>(url, membre);
  }
  deleteMembre(id: Number): Observable<any> {
    console.log(id);
    const url = `${this.apiUrl}/${id}`;
    return this.http.delete(url);
  }
  
}
