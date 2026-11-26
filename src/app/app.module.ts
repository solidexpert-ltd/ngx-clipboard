import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ClipboardModule } from '@solidexpert/ngx-clipboard';
import { AppComponent } from './app.component';

@NgModule({
    declarations: [AppComponent],
    imports: [BrowserAnimationsModule, FormsModule, ClipboardModule],
    providers: [],
    bootstrap: [AppComponent]
})
export class AppModule {}
