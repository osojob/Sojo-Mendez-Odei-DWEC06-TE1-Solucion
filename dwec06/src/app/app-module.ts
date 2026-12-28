import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http'; 
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Navbar } from './components/navbar/navbar';
import { Lista } from './components/lista/lista';
import { Crear } from './components/crear/crear';
import { Detalle } from './components/detalle/detalle';
import { NoEncontrado } from './components/no-encontrado/no-encontrado';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [App, Navbar, Lista, Crear, Detalle, NoEncontrado],
  imports: [BrowserModule, AppRoutingModule, RouterModule, HttpClientModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
