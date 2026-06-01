import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ItemComponent } from "./item/item";

@Component({
  selector: "app-root",
  templateUrl: "./app.html",
  styleUrls: ["./app.css"],
  standalone: true,
  imports: [CommonModule, ItemComponent],
})
export class App {
  title = "todo";
  filter: "all" | "active" | "done" = "all";

  allItems = [
    { description: "eat", done: true },
    { description: "sleep", done: false },
    { description: "play", done: false },
    { description: "laugh", done: false },
  ];

  get items() {
    if (this.filter === "all") {
      return this.allItems;
    }
    return this.allItems.filter((item) =>
      this.filter === "done" ? item.done : !item.done
    );
  }

  addItem(description: string) {
    this.allItems.unshift({ description, done: false });
  }

  remove(item: any) {
    this.allItems.splice(this.allItems.indexOf(item), 1);
  }
}