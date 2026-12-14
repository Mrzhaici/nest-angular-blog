import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Translation, TranslocoLoader, TranslocoLoaderData } from "@jsverse/transloco";
import { catchError, Observable, of } from "rxjs";


@Injectable({
  providedIn: 'root'
})
export class TranslocoHttpLoader implements TranslocoLoader {

  private http = inject(HttpClient);

  getTranslation(lang: string, data?: TranslocoLoaderData): Observable<Translation> | Promise<Translation> {
    return this.http.get<Translation>(`/i18n/${lang}.json`);
  }

}