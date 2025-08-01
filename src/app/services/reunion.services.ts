import { lastValueFrom } from 'rxjs';
import { ResponseAPI } from '../models/ResponseAPI';
import { reunion } from '../models/reunion';
import { appsettings } from '../settings/appsettings';
import { HttpClient, HttpHeaderResponse, HttpHeaders } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

@Injectable({
    providedIn: 'root'
  })
  export class reunionService {
  
    private http = inject(HttpClient);
    private apiUrl:string = appsettings.apiUrl + "reunionActas";
    private photo_url:string = appsettings.photo_url+"";
    private url : string = appsettings.url;
   
    constructor() { }
  

  
    async getData(text:string):Promise<any> {
  
      
    const body = {
      
    sessionId:'sesion123',
    action:'sendMessage'
    };

    
    
    const username = 'user';
    const password = '12345';
    const basicAuth = btoa(`${username}:${password}`);

    const options ={
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Basic ${basicAuth}`
      })
    };


    const response: any = await lastValueFrom(this.http.post<any>(this.url,body,options));

    return response;

    }
  




 


    lista(){
      return this.http.get<reunion[]>(this.apiUrl+'/Lista');
    }
    
   crearReunion(objeto:reunion){
         return this.http.post<ResponseAPI>(this.apiUrl+'/Crear',objeto);
       }
      async crear(objeto:reunion){
        
    const body = {
      
    objeto,
    sessionId:'sesion123',
    action:'sendMessage'
    };

    
    
    const username = 'user';
    const password = '12345';
    const basicAuth = btoa(`${username}:${password}`);

    const options ={
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Basic ${basicAuth}`
      })
    };
    //const response: any = await lastValueFrom(this.http.post<ResponseAPI>(this.url,body,options));
    //return response;
    return this.http.post<ResponseAPI>(this.url,body,options);
        //return this.http.post<ResponseAPI>(this.url,objeto,body,options);
      }


      editar(objeto:reunion){
        
    const body = {
      
    objeto,
    sessionId:'sesion123',
    action:'sendMessage'
    };

    
    
    const username = 'user';
    const password = '12345';
    const basicAuth = btoa(`${username}:${password}`);

    const options ={
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Basic ${basicAuth}`
      })
    };

        return this.http.post<ResponseAPI>(this.url,body,options);
       // return this.http.put(this.apiUrl+'/Editar',objeto);
      }
      eliminar(id:number){
        return this.http.delete(`${this.apiUrl}/${id}`);
      }
  }