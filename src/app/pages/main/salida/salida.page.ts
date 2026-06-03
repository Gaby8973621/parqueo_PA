import { Component, OnInit } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';

@Component({
  selector: 'app-salida',
  templateUrl: './salida.page.html', // Asegúrate de que este archivo exista
  styleUrls: ['./salida.page.scss'],
})
export class SalidaPage implements OnInit {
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
    hora_salida: '', // Nuevo campo para la hora de salida
    precio: ''
  };
  registroId: string | null = null;

  constructor(private firestore: AngularFirestore) { }

  ngOnInit() {
    // Obtener registros existentes al cargar la página
    this.firestore.collection('registros').snapshotChanges().subscribe((snapshot) => {
      this.registros = snapshot.map(doc => {
        return {
          id: doc.payload.doc.id,
          ...doc.payload.doc.data() as any
        };
      });
    });
  }

  onSubmit() {
    if (this.registroId) {
      // Actualizar el registro existente
      this.firestore.collection('registros').doc(this.registroId).update(this.nuevoRegistro).then(() => {
        console.log('Registro actualizado correctamente');
        this.clearForm();
      }).catch(error => {
        console.error('Error al actualizar el registro:', error);
      });
    } else {
      // Guardar el nuevo registro en Firestore
      this.firestore.collection('registros').add({ ...this.nuevoRegistro }).then(() => {
        console.log('Nuevo registro añadido');
        this.clearForm();
      }).catch(error => {
        console.error('Error al añadir el registro:', error);
      });
    }
  }

  editarRegistro(registro) {
    console.log('Editar registro', registro);
    this.registroId = registro.id;
    this.nuevoRegistro = { ...registro };
  }

  eliminarRegistro(registroId) {
    console.log('ID del registro a eliminar:', registroId);
    // Eliminar el registro en Firestore por su ID
    this.firestore.collection('registros').doc(registroId).delete().then(() => {
      console.log('Registro eliminado correctamente');
      // Eliminar el registro de la lista en el navegador
      this.registros = this.registros.filter(registro => registro.id !== registroId);
    }).catch(error => {
      console.error('Error al eliminar el registro:', error);
    });
  }

  clearForm() {
    // Limpiar el formulario
    this.nuevoRegistro = {
      id_cliente: '',
      fecha: '',
      nombre: '',
      codigo_ingreso: '',
      color_automovil: '',
      numero_placa: '',
      seleccion_parqueo: '',
      hora_entrada: '',
      hora_salida: '', // Asegúrate de limpiar también la hora de salida
      precio: ''
    };
    this.registroId = null;
  }
}
