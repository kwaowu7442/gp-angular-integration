//Kwadwo Owusu
import { Component, Input, Output, EventEmitter } from "@angular/core";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-item",
  templateUrl: "./item.html",
  styleUrls: ["./item.css"],
  standalone: true,
  imports: [CommonModule],
})
export class ItemComponent {
  editable = false;
  @Input() item: any;
  @Output() remove = new EventEmitter<any>();

  saveItem(description: string) {
    if (!description) return;
    this.editable = false;
    this.item.description = description;
  }
}