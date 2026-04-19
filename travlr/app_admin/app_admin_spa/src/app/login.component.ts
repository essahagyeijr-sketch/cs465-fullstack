import { HttpClient } from '@angular/common/http';

export class LoginComponent {
username = '';
password = '';

constructor(private http: HttpClient){}

login(){
this.http.post<any>('http://localhost:3000/api/login',{
username:this.username,
password:this.password
}).subscribe(res=>{
localStorage.setItem('travlr-token',res.token);
alert("Login Success");
});
}
}