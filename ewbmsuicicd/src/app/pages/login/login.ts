import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Loginservice } from '../../core/loginservice';
import { Router } from '@angular/router';

@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  showPassword = false;

  mobileNumber: string = '';
  password: string = '';
  constructor(private loginService: Loginservice, private router: Router) { }
  btnlogin() {
    //debugger;
    const credentials = {
      mobileNumber: this.mobileNumber,
      password: this.password,
    };
    this.loginService.login(credentials).subscribe({
      next: (response: any) => {
        debugger;
        if(response.isSuccess==true){
          this.router.navigate(['/dashboard']);
        }
        else{
          alert('Invalid mobile number or password');
        }
      },
      error: (err) => {
        console.error('Login failed', err);
      },
    });
  }
}
