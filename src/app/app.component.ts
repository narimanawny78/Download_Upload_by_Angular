import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule , RouterOutlet , HttpClientModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'DownLoad_Upload';
  inputData:string = '';
  FileUrl = 'https://api.escuelajs.co/api/v1/files/';
  uploadFileName : string[] =[];

  constructor(private http : HttpClient){}

  UploadImage(event:any){
    const file = event.currentTarget.files[0];
    if(file.type === 'image/png' && file.size < 2000000){
      const formObj = new FormData();
      formObj.append('file', file);
      this.http.post('https://api.escuelajs.co/api/v1/files/upload', formObj).subscribe((res: any) => {
        //  debugger;
         console.log(res);
         this.uploadFileName.push(res.filename);
         console.log(this.FileUrl + res.filename);
      });
      this.inputData = "";
    }else {
      if(file.size > 2000000){
        alert("file size must be less than 2 MB");
      }else{
        alert("File size must be in type png");
      }
    }
  }

  downloadFile(fileName:string){
    const downloadUrl = this.FileUrl + fileName;
    this.http.get(downloadUrl , {responseType: 'blob'}).subscribe((response: Blob)=>{
      const blob = new Blob([response] , {type: response.type});
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
    })
  }
}
