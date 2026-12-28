import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Lista } from './components/lista/lista';
import { Crear } from './components/crear/crear';
import { Detalle} from './components/detalle/detalle';
import { NoEncontrado } from './components/no-encontrado/no-encontrado';

const routes: Routes = [
  { path: '', redirectTo: 'posts', pathMatch: 'full' },
  { path: 'posts', component: Lista },
  { path: 'crear', component: Crear },
  { path: 'posts/:id', component: Detalle },
  { path: '**', component: NoEncontrado },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
