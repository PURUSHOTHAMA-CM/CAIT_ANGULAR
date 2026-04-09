src/app/
   ├── components/
   ├── services/
   ├── models/
   ├── app.module.ts


components/
   ├── todo/
   │     ├── todo.component.ts
   │     ├── todo.component.html
   │     ├── todo.component.css

.ts (Logic)
export class TodoComponent {
  // logic here
}
Handles:
    button clicks
    API calls
    data handling


All reusable Logic 
services/
   ├── todo.service.ts
   ├── auth.service.ts

*Components should NOT directly call APIs->Always go through service

models/
   ├── todo.model.ts
   ├── user.model.ts

   export interface Todo {
  id: number;
  task: string;
  completed: boolean;
}


App setup
app.module.ts (Main Configuration)

@NgModule({
  declarations: [AppComponent, TodoComponent],
  imports: [BrowserModule, HttpClientModule, FormsModule],
  bootstrap: [AppComponent]
})