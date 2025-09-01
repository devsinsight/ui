import { Column } from "devextreme/ui/data_grid";

export const accountColumns: Column[] = [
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
    "dataField": "clientCode",
    "caption": "Código Cliente",
    "visible": true,
    "allowEditing": true,
    "width": 120,
    "alignment": "left",
    "allowFiltering": true,
    "validationRules": [
      { "type": "required" }
    ]
  },
  {
    "dataField": "type",
    "caption": "Tipo",
    "visible": true,
    "allowEditing": true,
    "width": 200,
    calculateCellValue: (data) => {
      return data.type === 0 ? "Ahorros" : "Corriente";
    },
     "formItem": {
        "editorType": "dxSelectBox",
        "editorOptions": {
          "items": [
            { "id": "ahorros",   "text": "Ahorros" },
            { "id": "corriente", "text": "Corriente" }

          ],
          "valueExpr": "id",
          "displayExpr": "text",
          "searchEnabled": true,
          "placeholder": "Seleccione…"
        }
    },
   "validationRules": [
      {
        "type": "required",
        "message": "El tipo de cuenta es obligatorio"
      }
    ]
  },
  {
    "dataField": "balance",
    "caption": "Saldo Inicial",
    "visible": true,
    "dataType": "number",
    "width": 150,
    "alignment": "right",
    "validationRules": [
      { "type": "required" }
    ]
  },
  {
    "dataField": "isActive",
    "caption": "Estado",
    "visible": true,
    "width": 150,
    "formItem": { "visible": true },
    "alignment": "left"
  }
];
