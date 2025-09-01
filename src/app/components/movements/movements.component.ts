import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DxDataGridModule } from 'devextreme-angular';
import { ApiService } from '../../services/api.service';
import { exportDataGrid } from 'devextreme/pdf_exporter';
import jsPDF from 'jspdf';
import { movementColumns } from './movements.columns';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-movements',
  standalone: true,
  imports: [CommonModule, DxDataGridModule],
  templateUrl: './movements.component.html'
})
export class MovementsComponent {
  movements: any[] = [];
  columns = movementColumns;

  constructor(private api: ApiService, private toastr: ToastrService) {
    this.load();
  }

  load() {
    this.api.getMovements().subscribe(d => this.movements = d);
  }

  onAdd(e: any) {
    this.api.createMovement(e.data).subscribe({
      next: () => this.load(),
      error: (err) => {
        Object.entries(err.error.errors).forEach(([field, messages]) => {
          (messages as string[]).forEach(msg => {
            this.toastr.error(`${field}: ${msg}`);
          });
        });

        this.load();

      }
    });
  }

  onExporting(e: any) {
    const doc = new jsPDF();
    exportDataGrid({
      jsPDFDocument: doc,
      component: e.component,
    }).then(() => {
      doc.save('Movements.pdf');
    });
    e.cancel = true;
  }
}

