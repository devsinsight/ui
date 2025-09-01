import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DxDataGridModule, DxButtonModule, DxPopupModule, DxFormModule } from 'devextreme-angular';
import { ApiService } from '../../services/api.service';
import { clientColumns } from './clients.columns';

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [CommonModule, DxDataGridModule, DxButtonModule, DxPopupModule, DxFormModule],
  templateUrl: './clients.component.html',
})
export class ClientsComponent implements OnInit {
  clients: any[] = [];
  columns = clientColumns;
  config: any = { allowAdding: true, allowUpdating: true, allowDeleting: true, mode: 'row' };

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.api.getClients().subscribe(data => {
      this.clients = data ;
    });
  }

  onAdd(e: any) {
    this.api.createClient(e.data).subscribe(() => this.load());
  }

  onUpdate(e: any) {
    this.api.updateClient(e.data).subscribe(() => this.load());
  }

  onDelete(e: any) {
    this.api.deleteClient(e.data.clientCode).subscribe(() => this.load());
  }
}
