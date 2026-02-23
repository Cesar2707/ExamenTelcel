import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Client } from '../../Models/Client';
import { ClientService } from '../../services/client.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-agregar-client',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './agregar-client.component.html',
  styleUrl: './agregar-client.component.css'
})
export class AgregarClientComponent {

  client: Client = {id:0, nombre:'',ap_paterno:'',ap_materno:'',fecha_nacimiento:'',celular:'',correo:'',nss:'',curp:''}

  constructor(private clientService:ClientService, private router:Router){}

  guardar(){
    this.clientService.agregar(this.client).subscribe(()=>{
      this.router.navigate(['/']);
    })
  }
}
