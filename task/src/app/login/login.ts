import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Authservice } from '../service/authservice';
import { Router, RouterLink } from '@angular/router';
import { email } from '@angular/forms/signals';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule,RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  form!:FormGroup;

  constructor(private fb:FormBuilder,private auth:Authservice,private router:Router){
    this.form=this.fb.group({
      email:['',[Validators.required,Validators.email]],
      password:['',Validators.required]
    })
  }
  login(){
    this.auth.login(this.form.value).subscribe(data=>{
      this.auth.saveData(data);
      this.router.navigateByUrl("/dashboard");
    })
  }

}
