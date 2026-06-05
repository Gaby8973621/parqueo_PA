import { Component, OnInit } from '@angular/core';
import { AngularFirestore, AngularFirestoreCollection } from '@angular/fire/compat/firestore';
import { Chart } from 'chart.js';
import { Parqueo } from 'src/app/models/parqueo.model';
import { Location } from '@angular/common';
@Component({
  selector: 'app-grafica',
  templateUrl: './grafica.page.html',
  styleUrls: ['./grafica.page.scss'],
})
export class GraficaPage implements OnInit {
  usuarios: Parqueo[] = [];
  // Referencias a las gráficas para poder destruirlas
  graficaBarras!: Chart;
  graficaPastel!: Chart;
  parqueosCollection: AngularFirestoreCollection<Parqueo>;

  constructor(
    private firestore: AngularFirestore,
    private location: Location
  ) { }
  ngOnInit() {
    this.parqueosCollection = this.firestore.collection<Parqueo>('parqueos');
    this.parqueosCollection.valueChanges().subscribe(data => {
      this.usuarios = data;
      this.generarGraficaBarras();
      this.generarGraficaPastel();
    });
  }

  generarGraficaBarras() {
    const colores: { [key: string]: number } = {};
    this.usuarios.forEach(usuario => {
      if (usuario.colorAutomovil in colores) {
        colores[usuario.colorAutomovil]++;
      } else {
        colores[usuario.colorAutomovil] = 1;
      }
    });

    const canvas: HTMLCanvasElement = document.getElementById('graficaBarras') as HTMLCanvasElement;
    const ctx = canvas.getContext('2d');

    // Si la gráfica ya existe la eliminamos
    if (this.graficaBarras) {
      this.graficaBarras.destroy();
    }

    this.graficaBarras = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: Object.keys(colores),
        datasets: [{
          label: 'Cantidad de Automóviles por Color',
          data: Object.values(colores),
          backgroundColor: Object.keys(colores),
        }]
      },
      options: {
        scales: {
          yAxes: [{
            ticks: {
              beginAtZero: true
            }
          }]
        }
      }
    });
  }

  generarGraficaPastel() {
    const tiposParqueo: { [key: string]: number } = {};
    this.usuarios.forEach(usuario => {
      if (usuario.seleccionParqueo in tiposParqueo) {
        tiposParqueo[usuario.seleccionParqueo]++;
      } else {
        tiposParqueo[usuario.seleccionParqueo] = 1;
      }
    });

    const canvas: HTMLCanvasElement = document.getElementById('graficaPastel') as HTMLCanvasElement;
    const ctx = canvas.getContext('2d');

    if (this.graficaPastel) {
      this.graficaPastel.destroy();
    }

    this.graficaPastel = new Chart(ctx, {
      type: 'pie',
      data: {
        labels: Object.keys(tiposParqueo),
        datasets: [{
          label: 'Cantidad de Usuarios por Tipo de Parqueo',
          data: Object.values(tiposParqueo),
          backgroundColor: [
            '#FF6384',
            '#36A2EB',
            '#FFCE56',
            '#4BC0C0',
            '#9966FF',
            '#FF9966',
            '#66CCCC',
          ],
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false // Esto evita que la gráfica se vea aplastada
      }
    });
  }
    // Regresa a la página anterior
  volver() {
    this.location.back();
  }
}
