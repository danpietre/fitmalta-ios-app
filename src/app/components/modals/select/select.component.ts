import { Component, Input, ViewChild } from '@angular/core';
import { IonModal } from '@ionic/angular';

@Component({
  selector: 'app-select',
  templateUrl: './select.component.html',
  styleUrls: ['./select.component.scss'],
})

export class SelectComponent {
  @ViewChild(IonModal) modal: IonModal | undefined
  @Input()
  options: any[] = [];
  @Input() allowSearching: any;
  @Input() searchPlaceholder: any;

  filter = '';

  ngOnInit() {}

  returnValue(value: any) {
    this.modal?.dismiss(value);
  }

  closeSelector() {
    this.modal?.dismiss();
  }

  get filteredOptions() {
    return this.filter.length > 0 ? this.options.filter((e: { text: string; }) => e.text.toLowerCase().includes(this.filter.toLowerCase())) : this.options;
  }
}