import { Component,OnInit, Inject } from '@angular/core';
import { MatDialogClose, MatDialogContent,MatDialogTitle,MatDialogActions} from '@angular/material/dialog';
import { MatButton } from '@angular/material/button';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog'; 
import { reunion } from '../models/reunion';
@Component({
  selector: 'app-dialog-eliminar-reunion',
  imports: [MatDialogClose,MatDialogContent,MatDialogTitle,MatDialogActions,MatButton],
  templateUrl: './dialog-eliminar-reunion.component.html',
  styleUrl: './dialog-eliminar-reunion.component.css'
})
export class DialogEliminarReunionComponent implements OnInit{

  constructor(
    private dialogoReferencia: MatDialogRef<DialogEliminarReunionComponent>,
    @Inject(MAT_DIALOG_DATA) public reunionEliminar: reunion
  ) { }

  ngOnInit(): void {
  }

  eliminarReunion() {
    if (this.reunionEliminar) {
      this.dialogoReferencia.close('eliminar')
    }
  }
}
