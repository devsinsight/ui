import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DxDataGridModule } from 'devextreme-angular';
import { ApiService } from '../../services/api.service';
import { accountColumns } from './accounts.columns';

@Component({
  selector: 'app-accounts',
  standalone: true,
  imports: [CommonModule, DxDataGridModule],
  templateUrl: './accounts.component.html'
})
export class AccountsComponent {
  accounts: any[] = [];
  columns = accountColumns;

  constructor(private api: ApiService) {
    this.load();
  }

  load() {
    this.api.getAccounts().subscribe(d => this.accounts = d);
  }

  onAdd(e: any) {
    this.api.createAccount(e.data).subscribe(() => this.load());
  }
}
