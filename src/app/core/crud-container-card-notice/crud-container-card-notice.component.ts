import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

@Component({
    selector: 'app-crud-container-card-notice',
    imports: [MatButton, MatIcon],
    templateUrl: './crud-container-card-notice.component.html',
    standalone: true,
    styleUrl: './crud-container-card-notice.component.scss',
})
export class CrudContainerCardNoticeComponent {
    @Input()
    flippable!: boolean

    @Input()
    message!: string

    @Input()
    title!: string

    expanded = false;

    @Output() onOk = new EventEmitter<void>();

    onOkButtonClick(): void {
        this.onOk.emit();
    }
}
