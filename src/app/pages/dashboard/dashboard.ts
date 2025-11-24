import { Component, inject, signal } from '@angular/core';
import { Auth } from '../../services/auth';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // <--- This is key
import { DocsModel } from '../../models/docs-model';
import { DocsService } from '../../services/docs-service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  constructor(private auth:Auth){}
  route = inject(Router)

  logout(){
    this.auth.logout();
  }
  handleViewClick(id:string){
    this.route.navigate(['/view',id]);
    
  }
  private docsService = inject(DocsService);
  DocsData = signal<DocsModel[]>([])  
  error = signal<string|null>(null)
  loading = signal<boolean>(false)
  productDetails = signal<DocsModel|null>(null)
  popUp = signal<boolean>(false)
ngOnInit() {
  // Check if alert has already been shown
  const hasAlerted = localStorage.getItem('alertShown');

  if (!hasAlerted) {
    alert("បងនឹកអូនណាស់ សង្សាចាស់បង");
    // Save flag so it won't show again
    localStorage.setItem('alertShown', 'true');
  }

  this.laodDocs();
}

 viewProduct(id:string){
  this.popUp.set(true);
  this.loading.set(true);
  this.error.set(null);
  this.docsService.getProductById(id).subscribe({
    next:(data)=> {
      this.productDetails.set(data),
      this.loading.set(false);
      console.log("Product Details:", this.productDetails());
      console.log("Data from service:", data);
    },error:(err)=>{
      this.error.set(err.message);
      this.loading.set(false);
    }
 })}

 laodDocs(){
  this.loading.set(true);
  this.error.set(null);
  this.docsService.getUsers().subscribe({
    next:(data)=> {
      this.DocsData.set(data),
      this.loading.set(false);
      console.log("Data from service:", data);
    },error:(err)=>{
      this.error.set(err.message);
      this.loading.set(false);
    }
   
  })
 }
  childData = signal<string[]>([]);
  handleData(event:any[]){
    console.log("Received from child:", event); 
    const dataArr:any[] = []
    dataArr.push(event);
    this.childData.set(dataArr);
    console.log(this.childData()); 
    console.log("dataArr:", dataArr);
  }


  
categories = [
  {
    name: 'Electronic',
    children: [
      {
        name: 'Computer',
        children: [
          {
            name: 'Laptop',
            children: [
              {
                name: 'Asus',
                children: [
                  { name: 'ROG Strix', children: [] },
                  { name: 'TUF Gaming', children: [] }
                ]
              },
              { name: 'Dell', children: [] }
            ]
          }
        ]
      },
      { name: 'Phone', children: [] }
    ]
  },
  {
    name: 'Books',
    children: [
      {
        name: 'IT BOOKS',
        children: [
          {
            name: 'WEB BOOK',
            children: [
              {
                name: 'ANGULAR BOOK',
                children: [
                  { name: 'ROG Strix', children: [] },
                  { name: 'TUF Gaming', children: [] }
                ]
              },
              { name: 'REACT BOOK', children: [] }
            ]
          }
        ]
      },
      { name: 'Design Books', children: [{
        name: 'Adobe BOOKS',
        children: [
          {
            name: 'Photoshop BOOK',
            children: [
              {
                name: 'Tool BOOK',
                children: [
                  
                ]
              },
              { name: 'XD BOOK', children: [] }
            ]
          }
        ]
      }] }
    ]
  }
];

selectedCategories: string[] = [];
dropdownLevels: any[][] = [this.categories];


selectCategory(levelIndex: number, selectedName: string) {
  // Update selected categories path
  this.selectedCategories[levelIndex] = selectedName;

  // Reset deeper levels
  this.selectedCategories = this.selectedCategories.slice(0, levelIndex + 1);
  this.dropdownLevels = this.dropdownLevels.slice(0, levelIndex + 1);

  // Find selected category children for next level
  let current = this.categories;
  for (let i = 0; i <= levelIndex; i++) {
    current = current.find(c => c.name === this.selectedCategories[i])?.children || [];
  }

  if (current.length > 0) {
    this.dropdownLevels.push(current);
  }
}



}
