import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ReactiveFormsComponent } from './reactive-forms/reactive-forms.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { FormsComponent } from './forms/forms.component';
import { TempleateformsComponent } from './templeateforms/templeateforms.component';
import { TableFormsComponent } from './table-forms/table-forms.component';
import { TableDesignComponent } from './table-design/table-design.component';

@NgModule({
  declarations: [
    AppComponent,
    ReactiveFormsComponent,
    FormsComponent,
    TempleateformsComponent,
    TableFormsComponent,
    TableDesignComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
