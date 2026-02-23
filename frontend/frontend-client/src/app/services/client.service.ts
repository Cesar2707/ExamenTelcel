import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Client } from '../Models/Client';

@Injectable({
  providedIn: 'root'
})
export class ClientService {

  private baseURL = "http://localhost:7575/cliente";
  private usuario: string='';
  private password: string ='';
  constructor(private http:HttpClient) { }

  setCredenciales(usuario: string, password: string){
    this.usuario = usuario;
    this.password = password;
  }

  private getHeaders(): HttpHeaders {
    const credenciales = btoa(`${this.usuario}:${this.password}`);
    return new HttpHeaders({
      'Authorization': `Basic ${credenciales}`,
      'Content-Type': 'application/json'  
    });
  }

  listar(): Observable<Client[]>{
    return this.http.get<Client[]>(`${this.baseURL}/listar`, { headers: this.getHeaders() });
  }

  agregar(client: Client): Observable<Client>{
    return this.http.post<Client>(`${this.baseURL}/agregar`, client, { headers: this.getHeaders() }); 
  }

  obtenerpoid(id: number): Observable<Client>{
    return this.http.get<Client>(`${this.baseURL}/${id}`, { headers: this.getHeaders() }); 
  }

  actualizar(id: number, client: Client): Observable<Client>{
    return this.http.put<Client>(`${this.baseURL}/${id}`, client, { headers: this.getHeaders() });
  }

  eliminar(id: number): Observable<void>{
    return this.http.delete<void>(`${this.baseURL}/${id}`, { headers: this.getHeaders() }); 
  }
}
