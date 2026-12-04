import { Component } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { FechaService } from '../../servicios/fecha.service';
import { ListadofireService } from '../../servicios/listadofire.service';
import { FirestoreService } from '../../servicios/firestore.service';
import { CommonModule } from '@angular/common';
import { ListadoActualesComponent } from '../../componentes/listado-actuales/listado-actuales.component';
import { ListadoFaltantesComponent } from '../../componentes/listado-faltantes/listado-faltantes.component';
import { AuthService } from '../../servicios/auth.service';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

@Component({
  selector: 'app-controlpago',
  standalone: true,
  imports: [CommonModule, ListadoActualesComponent, ListadoFaltantesComponent],
  templateUrl: './controlpago.component.html',
  styleUrl: './controlpago.component.css'
})
export class ControlpagoComponent {

  constructor(public listadoFireServ : ListadofireService, 
  public fechaServ: FechaService, public fireServ: FirestoreService,
  public authServ: AuthService) { }

  resultadoPDF: any[] = [];
  
  ngOnInit(): void {
    this.fireServ.obtenerDatos();
    this.fireServ.getAll().subscribe(res => {
      this.resultadoPDF = res;
    });
  }

  enviarMensaje(cel: any){
    let url = environment.inicioTextoUrl+cel+environment.cuerpoTextoUrl;
    window.open(url, "_blank");
  }

  generarPDF() {
    if (!this.resultadoPDF || this.resultadoPDF.length === 0) {
      console.log('No hay resultados para imprimir');
      return;
    }
  
    const doc = new jsPDF({
      orientation: 'landscape',
      format: 'a3'
    });
  
    doc.text('Listado de resultados', 14, 15);
  
    autoTable(doc, {
      startY: 25,
      head: [[
        'ID',
        'Identificador',
        'Descripción',
        'Cel',
        'Fecha',
        'PON',
        'Enero',
        'Febrero',
        'Marzo',
        'Abril',
        'Mayo',
        'Junio',
        'Julio',
        'Agosto',
        'Septiembre',
        'Octubre',
        'Noviembre',
        'Diciembre'
      ]],
      body: this.resultadoPDF.map(item => [
        item.id ?? '',
        item.identificador ?? '',
        item.descripcion ?? '',
        item.cel ?? '',
        item.fecha ?? '',
        item.pon ?? '',
        item.pagoEnero ?? '',
        item.pagoFebrero ?? '',
        item.pagoMarzo ?? '',
        item.pagoAbril ?? '',
        item.pagoMayo ?? '',
        item.pagoJunio ?? '',
        item.pagoJulio ?? '',
        item.pagoAgosto ?? '',
        item.pagoSeptiembre ?? '',
        item.pagoOctubre ?? '',
        item.pagoNoviembre ?? '',
        item.pagoDiciembre ?? ''
      ]),
      styles: {
        fontSize: 7,
        cellPadding: 2
      },
      headStyles: {
        fillColor: [41, 80, 130]
      },
      theme: 'grid'
    });
  
    doc.save('resultados.pdf');
  }

}
