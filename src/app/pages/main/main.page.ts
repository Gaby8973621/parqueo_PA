import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { User } from 'src/app/models/user.model';
import { FirebaseService } from 'src/app/services/firebase.service';
import { UtilsService } from 'src/app/services/utils.service';

@Component({
  selector: 'app-main',
  templateUrl: './main.page.html',
  styleUrls: ['./main.page.scss'],
})
export class MainPage implements OnInit {

  pages = [
    { title: 'Inicio', url: '/main/home', icon: 'home-outline'},
    { title: 'Registro', url: '/main/registro', icon: 'person-outline'},
    { title: 'Gráfica', url: '/main/grafica', icon: 'analytics-outline'},

    { title: 'Disponibilidad', url: '/main/disponibilidad', icon: 'car-sport-outline' },

    { title: 'Información', url: '/main/informacion-uls', icon: 'information-circle-outline'},
    { title: 'Costos', url: '/main/costos', icon: 'cash-outline'},
    { title: 'Entrada', url: '/main/entrada', icon: 'car-sport-outline'},
    { title: 'Salida', url: '/main/salida', icon: 'car-outline'},
    { title: 'Reporte', url: '/main/reporte', icon: 'reader-outline'}
  ]

  router = inject(Router);
  firebaseSvc = inject(FirebaseService);
  utilsSvc = inject(UtilsService);
  currentPath: string = '';

  ngOnInit() {
    this.router.events.subscribe((event: any) => {
      if(event?.url) this.currentPath = event.url;

    })
  }

  user(): User {
    return this.utilsSvc.getFromLocalStorage('user'); //Nombre de usuario en menu desplegable
  }

    //===== Cerrar Sesion =======
    signOut(){
      this.firebaseSvc.signOut();
    }

}
