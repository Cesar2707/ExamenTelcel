import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Client } from '../../Models/Client';
import { ClientService } from '../../services/client.service';
import { Router } from '@angular/router';
import { ThisReceiver } from '@angular/compiler';

@Component({
  selector: 'app-listar-client',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './listar-client.component.html',
  styleUrl: './listar-client.component.css'
})
export class ListarClientComponent {

  client: Client[]=[];

  constructor(private clientService: ClientService, private  router:Router){}

  ngOnInit():void{
    this.obtenerClient();
  }

  obtenerClient(){
    this.clientService.listar().subscribe(data=>{
      this.client = data;
    });
  }

  agregar(){
    this.router.navigate(['/agregar'])
  }

  editar(id:number){
    this.router.navigate(['/editar',id]);
  }

  eliminar(id:number):void{
    if(confirm('Realmente deseas eliminar el cliente')){
      this.clientService.eliminar(id).subscribe({
        next:()=>{
          alert('El cliente ha sido eliminado');
          this.obtenerClient();
        },
        error: err =>{
          console.error(err);
          alert('Error al eliminar');
        }
      })
    }
  }
}
