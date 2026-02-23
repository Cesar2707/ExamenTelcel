import { Routes } from '@angular/router';
import { ListarClientComponent } from './components/listar-client/listar-client.component';
import { AgregarClientComponent } from './components/agregar-client/agregar-client.component';
import { EditarClientComponent } from './components/editar-client/editar-client.component';
import { LoginComponent } from './components/login/login.component';

export const routes: Routes = [
    {path:'', component: LoginComponent},
    {path:'listar', component: ListarClientComponent},
    {path:'agregar', component: AgregarClientComponent},
    {path: 'editar/:id', component: EditarClientComponent},
    {path: '**',redirectTo:'',pathMatch:'full'}
];
