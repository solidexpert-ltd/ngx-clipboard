import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ClipboardService } from '@solidexpert/ngx-clipboard';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class AppComponent implements OnInit {
    text1 = '';
    text2 = '';
    textModal = '';
    isCopied1 = false;
    isCopied2 = false;
    isCopied3 = false;
    basic = false;
    constructor(private _clipboardService: ClipboardService) {}

    ngOnInit() {
        // Handle copy response globally https://github.com/maxisam/ngx-clipboard#handle-copy-response-globally
        this._clipboardService.copyResponse$.subscribe(re => {
            if (re.isSuccess) {
                alert('copy success!');
            }
        });
    }
    callServiceToCopy() {
        this._clipboardService.copy('This is copy thru service copyFromContent directly');
    }

    onCopyFailure() {
        alert('copy fail!');
    }
}
