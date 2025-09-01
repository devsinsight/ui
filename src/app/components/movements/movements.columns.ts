import { Column } from "devextreme/ui/data_grid";

export const movementColumns: Column[] = [
  {
    "dataField": "dateIso",
    "caption": "Fecha",
    "visible": true,
    "formItem": { "visible": false },
    "width": 120
  },
  {
    "dataField": "clientName",
    "caption": "Cliente",
    "visible": true,
    "formItem": { "visible": false },
    "width": 200
  },
  {
    "dataField": "accountNumber",
    "caption": "Numero Cuenta",
    "visible": true,
    "allowEditing": true,
    "dataType": "string",
    "width": 200,
    "validationRules": [
      {
        "type": "required",
        "message": "El numero de cuenta es obligatorio"
      }
    ]
  },
  {
    "dataField": "accountType",
    "caption": "Tipo",
    "visible": true,
    "formItem": { "visible": false },
    "width": 150
  },
  {
    "dataField": "initialBalance",
    "caption": "Saldo Inicial",
    "visible": true,
    "formItem": { "visible": false },
    "width": 200
  },
  {
    "dataField": "amount",
    "caption": "Movimiento",
    "allowEditing": true,
    "visible": true,
    "formItem": { "visible": true, "label": {"text": "Monto"} },
    "width": 120,
    "validationRules": [
      {
        "type": "required",
        "message": "El monto es obligatorio"
      }
    ],
    calculateCellValue: (data) => {
      return data.amount * (data.type === 0 ? 1 : -1);
    }
  },
  {
    "dataField": "type",
    "caption": "Tipo de Movimiento",
    "allowEditing": true,
    "visible": false,
    "formItem": {
        "editorType": "dxSelectBox",
        "editorOptions": {
          "items": [
            { "id": "credito", "text": "Credito" },
            { "id": "debito",   "text": "Debito" }
          ],
          "valueExpr": "id",
          "displayExpr": "text",
          "searchEnabled": true,
          "placeholder": "Seleccione…"
        }
    },
    "width": 120,
    "validationRules": [
      {
        "type": "required",
        "message": "El tipo de movimiento es obligatorio"
      }
    ]
  },
  {
    "dataField": "balanceAfter",
    "caption": "Saldo Disponible",
    "visible": true,
    "formItem": { "visible": false },
    "width": 120
  }
];
