import { Component,EventEmitter,Input, Output } from '@angular/core';

@Component({
  selector: 'app-right-header-button',
  imports: [],
  templateUrl: './right-header-button.html',
  styleUrl: './right-header-button.css'
})
export class RightHeaderButton {
  mockData:any[] = [
    { id: 1, name: 'Item 1' },
    { id: 2, name: 'Item 2' },
    { id: 3, name: 'Item 3' }
  ]
  @Input() label = "បន្ថែមថ្មី";
  @Output() data = new EventEmitter<any[]>();

  dataClick(){
    localStorage.removeItem('access_token');
    window.location.href = '/login';
  }

}
