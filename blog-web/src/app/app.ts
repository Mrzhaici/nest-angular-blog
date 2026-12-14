import { booleanAttribute, Component, computed, contentChildren, CUSTOM_ELEMENTS_SCHEMA, inject, Injectable, input, linkedSignal, numberAttribute, resource, Signal, signal, WritableSignal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';


@Component({
  selector: 'blog-root',
  imports: [TranslocoPipe],
  templateUrl: './app.html',
  styleUrl: './app.less',
})
export class App {

  widthPx = input('', { transform: this.appendPx });

  disabled = input(false, { transform: booleanAttribute });
  value = input(0, { transform: numberAttribute });

  appendPx(value: number): string {
    return `${value}px`;
  }
  // toggle = contentChildren(CustomToggle, {descendants: true});

}
