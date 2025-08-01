 
import { Component, Inject, OnInit, AfterViewInit, ViewChild,inject,Input} from '@angular/core';

import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatButtonModule} from '@angular/material/button';
import {FormBuilder,FormGroup,ReactiveFormsModule,FormsModule, Validators} from '@angular/forms'; 
 
import { MatDialogContent,MatDialogActions,MatDialogModule, MatDialogClose } from '@angular/material/dialog'; 
 
import { reunionService} from '../services/reunion.services';
import { reunion } from '../models/reunion'; 
import { Router } from '@angular/router';

import { NgFor } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

import { appsettings } from '../settings/appsettings';
import { HttpClient } from '@angular/common/http';
@Component({
  selector: 'app-dialog-reunion',
  imports: [MatFormFieldModule,MatInputModule,MatButtonModule,ReactiveFormsModule,FormsModule,MatDialogContent,MatDialogActions,NgFor,MatDialogModule,MatDialogClose],
  templateUrl: './dialog-reunion.component.html',
  styleUrl: './dialog-reunion.component.css'
})
export default class DialogReunionComponent implements OnInit{
 
  
     
  accionBoton: string = "Guardar";
  accion:string ="Agregar";
  texto:String="";
  
  formReunion: FormGroup;
  public productoReunion: reunion[]=[];
 public PhotoPath=appsettings.photo_url; 
   
    constructor( private http:HttpClient,
      @Inject(MAT_DIALOG_DATA) public ReunionEditar: reunion,
    private dialogoReferencia: MatDialogRef<DialogReunionComponent>,
    private router:Router,
    public fb: FormBuilder,
    private reunionServicio:  reunionService,
    private _snackBar: MatSnackBar){


      this.formReunion = this.fb.group({
        descripcion:['', Validators.required], 
        correo:['', Validators.required]  
      })
      
      
      if (this.ReunionEditar) {
        this.accion = "Enviar";
        this.accionBoton = "Enviar Pdf";
      }
      
       

    }

   
 

  ngOnInit(): void {
      
    if( this.ReunionEditar){

      this.formReunion.patchValue({
        descripcion: this.ReunionEditar.descripcion, 
        correo: this.ReunionEditar.correo 
      })
    }
      
  }

  

  async agregarEditarReunion() {
 

    const _reunion: reunion = {
      id: this.ReunionEditar == null ? 0 : this.ReunionEditar.id,
      descripcion: this.formReunion.value.descripcion,  
      correo:this.formReunion.value.correo
    }
  
  
    if (this.ReunionEditar) {
  
      this.reunionServicio.editar(_reunion).subscribe({
        next: (data) => {
  
          if (data) {
            this.mostrarAlerta("El Acta fue creada y enviada al correo ingresado", "Exito");
            this.dialogoReferencia.close('Enviado')
          } else {
            this.mostrarAlerta("No se pudo enviar el Acta", "Error");
          }
  
        },
        error: (e) => {
          console.log(e)
        },
        complete: () => {
        }
      })
  
      
    } else {
  
      (await this.reunionServicio.crearReunion(_reunion)).subscribe({
        next: (data: any) => {
  
          if (data) {
            this.mostrarAlerta("El Acta fue registrado", "Exito");
            this.dialogoReferencia.close('agregado')
            this.texto
          } else {
            this.mostrarAlerta("No se pudo registrar el Acta", "Error");
          }
  
        },
        error: (e) => {
        },
        complete: () => {
        }
      })
  
      
    }
  }
 


mostrarAlerta(mensaje: string, tipo: string) {
  this._snackBar.open(mensaje, tipo, {
    horizontalPosition: "end",
    verticalPosition: "top",
    duration: 3000
  });
}

}
