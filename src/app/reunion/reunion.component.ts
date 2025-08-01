 
import { Component, OnInit, AfterViewInit,inject, ViewChild,Input} from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
 import { reunionService } from '../services/reunion.services';
import { MatSnackBar } from '@angular/material/snack-bar';
import { reunion } from '../models/reunion';  
import { appsettings } from '../settings/appsettings';
import {MatIcon, MatIconModule} from '@angular/material/icon'; 
import {FormBuilder,FormGroup,ReactiveFormsModule, Validators} from '@angular/forms'; 
import {MatTableDataSource, MatTableModule} from '@angular/material/table'; 
import { MatDialogModule } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms'; 
import {MatButtonModule} from '@angular/material/button';   

import { MatPaginator } from '@angular/material/paginator';
import {MatCardModule} from '@angular/material/card';
import { Router } from '@angular/router';  
 import { DialogEliminarReunionComponent } from '../dialog-eliminar-reunion/dialog-eliminar-reunion.component';
import DialogReunionComponent from '../dialog-reunion/dialog-reunion.component';
 

@Component({
  selector: 'app-reunion',
  imports: [ReactiveFormsModule,MatCardModule,MatTableModule,MatIconModule,MatButtonModule,FormsModule,MatDialogModule,MatIcon],
  templateUrl: './reunion.component.html',
  styleUrl: './reunion.component.css'
})
export default class UsuarioComponent {
 

  NombreRol: any= [];
  @Input('id') idD! : number; 
    public listaReunion:reunion[] = [];  
    public displayedColumns : string[] = ['id','descripcion','correo','accion'];
    dataSource = new MatTableDataSource();
    public formBuild = inject(FormBuilder);
    @ViewChild(MatPaginator) paginator!: MatPaginator;
    public PhotoPath=appsettings.photo_url;  
    ngAfterViewInit() {
      this.dataSource.paginator = this.paginator;
    } 
    applyFilter(event: Event) {
      const filterValue = (event.target as HTMLInputElement).value;
      this.dataSource.filter = filterValue.trim().toLowerCase();
    }
 
    mostrarReunion() {
      this.reunionServicio.lista().subscribe({
        next: (data) => {
          if(data)
            this.dataSource.data = data;
          else
            this._snackBar.open("No se encontraron datos", 'Oops!', { duration: 2000 });
        },
        error: (e) => {
        },
        complete: () => {
    
        }
      })
    }

  



    


    constructor(private _snackBar: MatSnackBar,private router:Router,private dialog: MatDialog, private reunionServicio :reunionService){

       this.mostrarReunion();
      
    }

    agregarActa() {
    
      this.dialog.open(DialogReunionComponent, {
        disableClose: true
      }).afterClosed().subscribe(result => {
        if (result === "agregado") {
          this.mostrarReunion();
        }
      });
    }
    

    editarReunion(reunion: reunion) {
      this.dialog.open(DialogReunionComponent, {
        disableClose: true,
        data: reunion

        
      }).afterClosed().subscribe(result => {
   
        if (result === "editado")
          this.mostrarReunion();
   
      });
    }

 
   
    eliminar(objeto:reunion){

      this.dialog.open(DialogEliminarReunionComponent, {
        disableClose: true,
        data: objeto
      }).afterClosed().subscribe(result => {
      
        if (result === "eliminar") {
      
          this.reunionServicio.eliminar(objeto.id).subscribe({
            next: (data) => {
      
              if (data) {
                this.mostrarAlerta("El producto fue eliminado", "Listo!")
                this.mostrarReunion();
              } else {
                this.mostrarAlerta("No se pudo eliminar el producto", "Error");
              }
      
            },
            error: (e) => {
            },
            complete: () => {
            }
          })
      
        }
      
      
      
      });
  
   
    }
     
  
      mostrarAlerta(mensaje: string, tipo: string) {
        this._snackBar.open(mensaje, tipo, {
          horizontalPosition: "end",
          verticalPosition: "top",
          duration: 3000
        });
      }


}
