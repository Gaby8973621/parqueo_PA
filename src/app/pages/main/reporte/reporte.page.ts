import { Component, OnInit } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import jsPDF from 'jspdf';

@Component({
  selector: 'app-reporte',
  templateUrl: './reporte.page.html',
  styleUrls: ['./reporte.page.scss'],
})
export class ReportePage implements OnInit {
  totalesPorParque: { [key: string]: number } = {};
  sumarioTotal: number = 0;
  filtroParque: string = '';
  filtroFechaInicio: string = '';
  filtroFechaFin: string = '';

  constructor(private firestore: AngularFirestore) { }

  ngOnInit() {
    this.cargarRegistros();
  }

  cargarRegistros() {
    this.firestore.collection('registros').snapshotChanges().subscribe((snapshot) => {
      const registros = snapshot.map(doc => doc.payload.doc.data() as any);
      this.calcularTotalesPorParque(registros);
    });
  }

  calcularTotalesPorParque(registros: any[]) {
    this.totalesPorParque = {};
    this.sumarioTotal = 0;

    registros.forEach(registro => {
      const parque = registro.seleccion_parqueo;
      const precio = parseFloat(registro.precio);

      if (!isNaN(precio)) {
        if (!this.totalesPorParque[parque]) {
          this.totalesPorParque[parque] = 0;
        }
        this.totalesPorParque[parque] += precio;
        this.sumarioTotal += precio;
      }
    });
  }

  aplicarFiltro() {
    this.firestore.collection('registros').snapshotChanges().subscribe((snapshot) => {
      let registros = snapshot.map(doc => doc.payload.doc.data() as any);

      if (this.filtroParque) {
        registros = registros.filter(registro => registro.seleccion_parqueo === this.filtroParque);
      }

      if (this.filtroFechaInicio) {
        const inicio = new Date(this.filtroFechaInicio);
        registros = registros.filter(registro => new Date(registro.fecha) >= inicio);
      }

      if (this.filtroFechaFin) {
        const fin = new Date(this.filtroFechaFin);
        registros = registros.filter(registro => new Date(registro.fecha) <= fin);
      }

      this.calcularTotalesPorParque(registros);
    });
  }

  generarReportePDF() {
    const doc = new jsPDF();

    // Agregar el título
    doc.text('Reporte de Totales por Parqueo', 10, 10);

    // Agregar los datos de los totales por parqueo
    let posY = 20;
    for (const parque of Object.keys(this.totalesPorParque)) {
      doc.text(`${parque}: ${this.totalesPorParque[parque]}`, 10, posY);
      posY += 10;
    }

    // Agregar el total general
    doc.text(`Total General: ${this.sumarioTotal}`, 10, posY + 10);

    // Guardar el PDF
    doc.save('reporte_totales_parqueo.pdf');
  }

  objectKeys(obj: any): string[] {
    return Object.keys(obj);
  }
}
