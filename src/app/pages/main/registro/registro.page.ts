import { Component, ElementRef, ViewChild, inject } from '@angular/core';
import { AngularFirestore, AngularFirestoreCollection } from '@angular/fire/compat/firestore';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { UtilsService } from 'src/app/services/utils.service';
import { AddUpdateParqueousuarioComponent } from 'src/app/shared/components/add-update-parqueousuario/add-update-parqueousuario.component';
import * as QRCode from 'qrcode';

export interface Parqueo {
  idCliente: number;
  nombre: string;
  codigoIngreso: string;
  colorAutomovil: string;
  numeroPlaca: number;
  seleccionParqueo: string;
}

@Component({
  selector: 'app-registro',
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
})
export class RegistroPage {

  idCliente: number;
  nombre: string;
  codigoIngreso: string;
  colorAutomovil: string;
  numeroPlaca: number;
  seleccionParqueo: string;
  parqueosCollection: AngularFirestoreCollection<Parqueo>;
  usuarios: Parqueo[];

  @ViewChild('qrContainer', { static: false }) qrContainer: ElementRef;

  utilsSvc = inject(UtilsService);

  constructor(private firestore: AngularFirestore) {
    this.parqueosCollection = this.firestore.collection<Parqueo>('parqueos');
    this.parqueosCollection.valueChanges().subscribe(data => {
      this.usuarios = data;
    });
  }

  generarCodigoQR(usuario: Parqueo) {
    if (!(this.qrContainer.nativeElement instanceof HTMLCanvasElement)) {
      console.error('El contenedor QR no es un elemento canvas');
      return;
    }

    QRCode.toCanvas(
      this.qrContainer.nativeElement,
      JSON.stringify(usuario),
      { errorCorrectionLevel: 'H', width: 128 },
      (error) => {
        if (error) {
          console.error('Error al generar el código QR:', error);
        } else {
          console.log('Código QR generado correctamente');
          this.descargarCodigoQR();
        }
      }
    );
  }

  descargarCodigoQR() {
    const canvas = this.qrContainer.nativeElement;
    const qrDataUrl = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = qrDataUrl;
    a.download = 'codigo_qr.png';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  guardarDatos() {
    this.parqueosCollection.add({
      idCliente: this.idCliente,
      nombre: this.nombre,
      codigoIngreso: this.codigoIngreso,
      colorAutomovil: this.colorAutomovil,
      numeroPlaca: this.numeroPlaca,
      seleccionParqueo: this.seleccionParqueo
    }).then(() => {
      console.log('Datos guardados correctamente en Firestore');
      this.idCliente = null;
      this.nombre = '';
      this.codigoIngreso = '';
      this.colorAutomovil = '';
      this.numeroPlaca = null;
      this.seleccionParqueo = '';
    }).catch(error => {
      console.error('Error al guardar los datos en Firestore:', error);
    });
  }

  generarReportePDF() {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');

    const title = 'Reporte de Usuarios';
    const titleWidth = doc.getStringUnitWidth(title) * 18 / doc.internal.scaleFactor;
    const titleX = (doc.internal.pageSize.getWidth() - titleWidth) / 2;

    doc.text(title, titleX, 10);

    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');

    const data = this.usuarios.map(usuario => [
      usuario.idCliente,
      usuario.nombre,
      usuario.codigoIngreso,
      usuario.colorAutomovil,
      usuario.numeroPlaca,
      usuario.seleccionParqueo
    ]);

    (doc as any).autoTable({
      head: [['ID Cliente', 'Nombre', 'Código de Ingreso', 'Color del Automóvil', 'Número de Placa', 'Selección de parqueo']],
      body: data,
      startY: 20,
      margin: { top: 15 },
    });

    doc.save('reporte_usuarios.pdf');
  }

  eliminarUsuario(usuario: Parqueo) {
    const idCliente = usuario.idCliente;

    this.parqueosCollection.ref.where('idCliente', '==', idCliente).get()
      .then(snapshot => {
        snapshot.forEach(doc => {
          doc.ref.delete().then(() => {
            console.log('Usuario eliminado correctamente');
          }).catch(error => {
            console.error('Error al eliminar usuario:', error);
          });
        });
      })
      .catch(error => {
        console.error('Error al buscar usuario:', error);
      });
  }

  addUpdateparqueoUsuario() {
    this.utilsSvc.presentModal({
      component: AddUpdateParqueousuarioComponent,
      cssClass: 'add-update-modal'
    });
  }
}
