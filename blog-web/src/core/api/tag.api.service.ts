import { Injectable } from "@angular/core";
import { BaseApiClient } from "./base.api";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { TagResponseDto } from "@constant/tag.constant";


@Injectable({
  providedIn: "root"
})
export class TagApiClientService extends BaseApiClient {

  constructor(
    http: HttpClient
  ) {
    super(http);
  }

  findAllTag(): Observable<TagResponseDto[]> {
    return this.get('tag');
  }
}