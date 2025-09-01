import { Column } from "devextreme/ui/data_grid";

export const clientColumns: Column[] = [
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
    "dataField": "name",
    "caption": "Nombre",
    "visible": true,
    "allowEditing": true,
    "width": 200,
    "alignment": "left",
    "validationRules": [
      { "type": "required" },
      { "type": "stringLength", "max": 200 }
    ]
  },
  {
    "dataField": "age",
    "caption": "Edad",
    "visible": true,
    "dataType": "number",
    "width": 80,
    "alignment": "right",
    "validationRules": [
      { "type": "required" },
      { "type": "range", "min": 18, "max": 120 }
    ]
  },
  {
    "dataField": "identification",
    "caption": "Identificación",
    "visible": true,
    "width": 150,
    "alignment": "left",
    "validationRules": [
      { "type": "required" },
      { "type": "stringLength", "max": 50 }
    ]
  },
  {
    "dataField": "address",
    "caption": "Dirección",
    "visible": true,
    "width": 250,
    "alignment": "left",
    "validationRules": [
      { "type": "stringLength", "max": 250 }
    ]
  },
  {
    "dataField": "phone",
    "caption": "Teléfono",
    "visible": true,
    "width": 120,
    "alignment": "left",
    "validationRules": [
      { "type": "required" }
    ]
  },
  {
    "dataField": "password",
    "caption": "Contraseña",
    "visible": true,
    "allowEditing": true,
    "width": 150,
    "editorOptions": { "mode": "password" },
    "validationRules": []
  },
    {
    "dataField": "isActive",
    "caption": "Activo",
    "visible": true,
    "dataType": "boolean",
    "width": 100,
    "alignment": "center"
  },
];
