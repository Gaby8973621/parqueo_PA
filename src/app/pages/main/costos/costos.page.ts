import { Component, OnInit } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import * as jsPDF from 'jspdf';

@Component({
  selector: 'app-costos',
  templateUrl: './costos.page.html',
  styleUrls: ['./costos.page.scss'],
})
export class CostosPage implements OnInit {
  registros: Array<any> = [];
  nuevoRegistro: any = {
    id_cliente: '',
    fecha: '',
    nombre: '',
    codigo_ingreso: '',
    color_automovil: '',
    numero_placa: '',
    seleccion_parqueo: '',
    hora_entrada: '',
    hora_salida: '',
    precio: ''
  };
  registroId: string | null = null;
  searchTerm: string = '';
  filteredRegistros: Array<any> = [];

  // Paginación
  paginatedRegistros: Array<any> = [];
  itemsPerPage: number = 10; // Número de registros por página
  currentPage: number = 1; // Página actual
  totalPages: number = 1; // Total de páginas

  constructor(private firestore: AngularFirestore) { }

  ngOnInit() {
    this.obtenerRegistros();
  }

  obtenerRegistros() {
    this.firestore.collection('registros').snapshotChanges().subscribe((snapshot) => {
      this.registros = snapshot.map(doc => {
        return {
          id: doc.payload.doc.id,
          ...doc.payload.doc.data() as any
        };
      });
      this.filteredRegistros = [...this.registros]; // inicialmente, los registros filtrados son iguales a todos los registros
      this.paginateRegistros();
    });
  }

  onSubmit() {
    if (this.registroId) {
      this.actualizarRegistro();
    } else {
      this.guardarRegistro();
    }
  }

  guardarRegistro() {
    this.firestore.collection('registros').add({ ...this.nuevoRegistro }).then(() => {
      console.log('Nuevo registro añadido');
      this.clearForm();
    }).catch(error => {
      console.error('Error al añadir el registro:', error);
    });
  }

  actualizarRegistro() {
    this.firestore.collection('registros').doc(this.registroId).update(this.nuevoRegistro).then(() => {
      console.log('Registro actualizado correctamente');
      this.clearForm();
    }).catch(error => {
      console.error('Error al actualizar el registro:', error);
    });
  }

  editarRegistro(registro) {
    console.log('Editar registro', registro);
    this.registroId = registro.id;
    this.nuevoRegistro = { ...registro };
  }

  eliminarRegistro(registroId) {
    console.log('ID del registro a eliminar:', registroId);
    this.firestore.collection('registros').doc(registroId).delete().then(() => {
      console.log('Registro eliminado correctamente');
      this.registros = this.registros.filter(registro => registro.id !== registroId);
      this.filterRegistros(); // después de eliminar un registro, aplicar nuevamente el filtro
      this.paginateRegistros(); // también, paginar nuevamente los registros
    }).catch(error => {
      console.error('Error al eliminar el registro:', error);
    });
  }

  clearForm() {
    this.nuevoRegistro = {
      id_cliente: '',
      fecha: '',
      nombre: '',
      codigo_ingreso: '',
      color_automovil: '',
      numero_placa: '',
      seleccion_parqueo: '',
      hora_entrada: '',
      hora_salida: '',
      precio: ''
    };
    this.registroId = null;
  }

  generarTicket(registro) {
    const ticket = new jsPDF.jsPDF(); // Inicializamos el documento PDF
    ticket.text(`TICKET DE ESTACIONAMIENTO`, 10, 10);
    ticket.text(`Nombre: ${registro.nombre}`, 10, 20);
    ticket.text(`Número de placa: ${registro.numero_placa}`, 10, 30);
    ticket.text(`Hora de entrada: ${registro.hora_entrada}`, 10, 40);
    ticket.text(`Hora de salida: ${registro.hora_salida}`, 10, 50);
    ticket.text(`Precio: ${registro.precio}`, 10, 60);
    ticket.save('ticket.pdf');
  }

  redirectToPaypal() {
    // Redireccionar a la URL de PayPal
    window.location.href = 'https://www.paypal.com';
  }

  filterRegistros() {
    this.filteredRegistros = this.registros.filter(registro =>
      registro.nombre.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
    this.paginateRegistros(); // después de filtrar, paginar nuevamente los registros
  }

  paginateRegistros() {
    this.totalPages = Math.ceil(this.filteredRegistros.length / this.itemsPerPage);
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    this.paginatedRegistros = this.filteredRegistros.slice(startIndex, endIndex);
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.paginateRegistros();
    }
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.paginateRegistros();
    }
  }
}
