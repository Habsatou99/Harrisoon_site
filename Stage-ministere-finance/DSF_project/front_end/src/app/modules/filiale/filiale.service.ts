import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FilialeService {
  private urlComplement = "http://localhost:4200"

  private apiUrl = '/dsf/filiales';


  constructor(private http: HttpClient) { }
  getById(id : number): Observable<any> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.get<any>(url);
  }

  save(filiale: any): Observable<any> {
    /*const httpOptions = {
     
    };*/

    return this.http.post<any>(this.apiUrl, filiale)
      .pipe(
        catchError(this.handleError)
      );
  }

  private handleError(error: any) {
    console.error('Erreur lors de la requête : ', error);
    return throwError(() => new Error('Erreur lors de la requête. Veuillez réessayer.'));
  }
  getFiliales(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  updateUser(id: string, filiale: any): Observable<any> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.put<any>(url, filiale);
  }
  deleteFiliale(id: Number): Observable<any> {
    console.log(id);
    const url = `${this.apiUrl}/${id}`;
    return this.http.delete(url);
  }
  

}
