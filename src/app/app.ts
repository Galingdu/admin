import { CommonModule, JsonPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {DocsModel} from './models/docs-model'
import { DocsService } from './services/docs-service';

interface DocumentGroup {
  id: number;
  name: string;
  createdAt: string;
  children?: DocumentGroup[];
  expanded?: boolean; // for UI state
}



@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
 private docsService = inject(DocsService);
  DocsData = signal<DocsModel[]>([])  
  error = signal<string|null>(null)
  loading = signal<boolean>(false)
  productDetails = signal<DocsModel|null>(null)
  popUp = signal<boolean>(false)
 ngOnInit(){
  this.laodDocs()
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

  data = signal<DocumentGroup[]>([
    {
      id: 1,
      name: 'ប្រភេទឯកសារ',
      createdAt: '១៦ តុលា ២០២៥ - ០៦:៣០ ព្រឹក',
      expanded: false,
      children: [
        {
          id: 2,
          name: 'អនុប្រភេទទី១',
          createdAt: '១៦ តុលា ២០២៥ - ០៦:៣០ ព្រឹក',
          children: [
            {
              id: 3,
              name: 'ឯកសារផ្ទាល់ខ្លួន',
              createdAt: '១៦ តុលា ២០២៥ - ០៦:៣០ ព្រឹក',
              children:[
                {
                  id: 6,
                  name: 'ឯកសារផ្ទាល់ខ្លួន',
                createdAt: '១៦ តុលា ២០២៥ - ០៦:៣០ ព្រឹក',}
              ]
            },
            {
              id: 3,
              name: 'ឯកសារផ្ទាល់ខ្លួន',
              createdAt: '១៦ តុលា ២០២៥ - ០៦:៣០ ព្រឹក',
            },
          ],
        },
        {
          id: 4,
          name: 'អនុប្រភេទទី២',
          createdAt: '១៦ តុលា ២០២៥ - ០៦:៣០ ព្រឹក',
        },
        {
          id: 4,
          name: 'អនុប្រភេទទី២',
          createdAt: '១៦ តុលា ២០២៥ - ០៦:៣០ ព្រឹក',
        },
      ],
    },
    {
      id: 5,
      name: 'ប្រភេទឯកសារផ្សេងទៀត',
      createdAt: '១៦ តុលា ២០២៥ - ០៦:៣០ ព្រឹក',
      children: [
            {
              id: 3,
              name: 'ឯកសារផ្ទាល់ខ្លួន',
              createdAt: '១៦ តុលា ២០២៥ - ០៦:៣០ ព្រឹក',
            },
            {
              id: 3,
              name: 'ឯកសារផ្ទាល់ខ្លួន',
              createdAt: '១៦ តុលា ២០២៥ - ០៦:៣០ ព្រឹក',
            },
          ],
    },
  ]);
  toggleExpand(item: DocumentGroup) {
    item.expanded = !item.expanded;
  }
//   public Editor = ClassicEditor as any;  // 👈 cast to any to satisfy Angular
//   public Font = ClassicEditor as any;  // 👈 cast to any to satisfy Angular
//   public Highlight = ClassicEditor as any;  // 👈 cast to any to satisfy Angular
//   public editorData = 'បញ្ចូលអត្ថបទនៅទីនេះ:';
//   public editorConfig = {
//   toolbar: [
//     'heading', '|',
//     'bold', 'italic', 'underline', '|',
//     'fontColor', 'fontBackgroundColor', 'highlight', '|',
//     'alignment', 'fontSize', '|',
//     'undo', 'redo'
//   ],
//   fontColor: {
//     colors: [
//       {
//         color: '#FF0000',
//         label: 'Red'
//       },
//       {
//         color: '#00FF00',
//         label: 'Green'
//       },
//       {
//         color: '#0000FF',
//         label: 'Blue'
//       },
//       {
//         color: '#FFC107',
//         label: 'Amber'
//       },
//       {
//         color: '#673AB7',
//         label: 'Deep Purple'
//       }
//     ]
//   },
//   highlight: {
//     options: [
//       {
//         model: 'yellowMarker',
//         class: 'marker-yellow',
//         title: 'Yellow Marker',
//         color: 'var(--ck-highlight-marker-yellow)',
//         type: 'marker'
//       },
//       {
//         model: 'greenMarker',
//         class: 'marker-green',
//         title: 'Green Marker',
//         color: 'var(--ck-highlight-marker-green)',
//         type: 'marker'
//       }
//     ]
//   }
// };

}