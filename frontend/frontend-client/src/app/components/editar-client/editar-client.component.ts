import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Client } from '../../Models/Client';
import { ActivatedRoute, Router } from '@angular/router';
import { ClientService } from '../../services/client.service';

@Component({
  selector: 'app-editar-client',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './editar-client.component.html',
  styleUrl: './editar-client.component.css'
})
export class EditarClientComponent implements OnInit {

  client: Client = {id:0,nombre:'',ap_paterno:'',ap_materno:'',fecha_nacimiento:'',celular:'',correo:'',nss:'',curp:''}

  constructor(private route:ActivatedRoute,  private router: Router, private clientService:ClientService){}
  
  ngOnInit(): void {
      this.route.params.subscribe(params=>{
        const id = +params['id'];
        if(id>0){
          this.clientService.obtenerpoid(id).subscribe(data=>{
            this.client = data;
            this.isLoaded = true;  
          });
        }
      });
  }
  isLoaded = false;

  actualizar():void{
    if(!this.isLoaded){
      alert('CARGANDO DATOS, POR FAVOR ESSPERE........');
      return;
    }
    if(this.client.correo){
      console.log('ACTUALIZAR CORREO', this.client)
      this.clientService.actualizar(this.client.id, this.client).subscribe(()=>{
        this.router.navigate(['/listar']);
      });
    }else{
      alert('CORREO NO PUEDE IR VACIO.....');
    }
  }
}
