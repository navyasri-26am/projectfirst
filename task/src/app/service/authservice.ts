import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Authservice {
  constructor(private http:HttpClient){}
  api="https://api.freeprojectapi.com/api/BusBooking";
  login(data:any){
    return this.http.post(`${this.api}/login`,data,{responseType:'text'})
  }
  register(data:any){

  }
  saveData(data:string){
    localStorage.setItem('data',data);
  }
  getData(){
    return localStorage.getItem('data');
  }
  logout(){
    localStorage.clear();
  }
  isLogged(){
    return !!this.getData();
  }
}
