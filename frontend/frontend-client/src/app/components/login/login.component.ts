import { Component } from '@angular/core';
import { ClientService } from '../../services/client.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  usuario: string = '';
  password: string = '';
  error: string = '';

  constructor(private clienteService: ClientService, private router: Router){}

  login(){
    this.clienteService.setCredenciales(this.usuario,this.password);
    this.clienteService.listar().subscribe({
        next: () => {
          this.router.navigate(['/listar']);
        },
      error: () => {
        this.error = 'Usuario o contraseña incorrectos'
      }
    });
  }
}
