import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly baseUrl = 'http://localhost:8081/api/v1';

  constructor(private http: HttpClient) {}

  getClients(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/clientes`);
  }
  createClient(client: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/clientes`, client);
  }
  updateClient(client: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/clientes`, client);
  }
  deleteClient(clientCode: string): Observable<any> {
    return this.http.patch(`${this.baseUrl}/clientes/${clientCode}`, { isActive: false });
  }

  getAccounts(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/cuentas`);
  }
  createAccount(acc: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/cuentas`, {...acc, InitialBalance: acc.balance, isActive: true });
  }

  getMovements(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/movimientos`);
  }
  createMovement(mov: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/movimientos`, mov);
  }
}
