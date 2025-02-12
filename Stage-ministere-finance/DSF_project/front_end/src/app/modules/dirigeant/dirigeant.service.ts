import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DirigeantService {
  private urlComplement = "http://localhost:4200"

  private apiUrl = '/dsf/dirigeants';


  constructor(private http: HttpClient) { }
  getById(id : number): Observable<any> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.get<any>(url);
  }

  save(dirigeant: any): Observable<any> {
    /*const httpOptions = {
     
    };*/

    return this.http.post<any>(this.apiUrl, dirigeant)
      .pipe(
        catchError(this.handleError)
      );
  }

  private handleError(error: any) {
    console.error('Erreur lors de la requête : ', error);
    return throwError(() => new Error('Erreur lors de la requête. Veuillez réessayer.'));
  }
  getDirigeants(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  updateUser(id: string, dirigeant: any): Observable<any> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.put<any>(url, dirigeant);
  }
  deleteDirigeant(id: Number): Observable<any> {
    console.log(id);
    const url = `${this.apiUrl}/${id}`;
    return this.http.delete(url);
  }
  

}
