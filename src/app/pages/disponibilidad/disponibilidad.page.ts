import { Component, OnInit } from '@angular/core';

import { AngularFirestore } from '@angular/fire/compat/firestore';

import { Location } from '@angular/common';

@Component({
  selector: 'app-disponibilidad',
  templateUrl: './disponibilidad.page.html',
  styleUrls: ['./disponibilidad.page.scss'],
})
export class DisponibilidadPage implements OnInit {

  // Cantidad total de espacios del estacionamiento
  totalEspacios = 50;

  // Cantidad de espacios actualmente ocupados
  ocupados = 0;

  // Cantidad de espacios disponibles
  disponibles = 0;

  porcentaje = 0;

  constructor(

    // Servicio para consultar Firestore
    private firestore: AngularFirestore,

    //  página anterior
    private location: Location

  ) {}

  ngOnInit() {

    // Escucha en tiempo real los cambios del parqueo
    this.firestore
      .collection('parqueos')
      .valueChanges()
      .subscribe((parqueos: any[]) => {

        // Cuenta cuántos vehículos están registrados actualmente
        this.ocupados = parqueos.length;

        // Calcula los espacios disponibles
        this.disponibles = this.totalEspacios - this.ocupados;

        // Calcula el porcentaje  del parqueo
        this.porcentaje =
          (this.ocupados / this.totalEspacios) * 100;

      });
  }

  // Regresa a la página anterior
  volver() {
    this.location.back();
  }
}
