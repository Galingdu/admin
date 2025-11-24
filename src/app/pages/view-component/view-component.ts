import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { DocsService } from '../../services/docs-service';
import { DocsModel } from '../../models/docs-model';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-view-component',
  imports: [JsonPipe],
  templateUrl: './view-component.html',
  styleUrl: './view-component.css'
})
export class ViewComponent {
  route = inject(Router)
  docsService = inject(DocsService)
  productDetails = signal<DocsModel|null>(null)
  ngOnInit(){
    const id = this.route.url.split('/').pop();
    this.docsService.getProductById(id!).subscribe({
      next:(data)=>{
        console.log("Product Details in ViewComponent:", data);
        this.productDetails.set(data);
      },error:(err)=>{
        console.log("Error fetching product details:", err);
      }
    })
    
  }


}
