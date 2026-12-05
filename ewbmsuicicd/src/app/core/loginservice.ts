import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

@Service()
export class Loginservice {
    private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  login(body: any): Observable<any> {
    return this.http.post<any>(this.apiUrl + '/Login/LoginWeb', body);
  }
}
