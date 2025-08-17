// src/app/services/openai.service.ts
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class OpenAIService {
  private apiKey = 'sk-REPLACE_WITH_YOURS'; // ⚠️ DO NOT expose in production
  private apiUrl = 'https://api.openai.com/v1/chat/completions';

  constructor(private http: HttpClient) {}

  async sendMessage(messages: any[], model = 'gpt-3.5-turbo') {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.apiKey}`
    });

    const body = {
      model,
      messages,
      temperature: 0.9
    };

    return this.http.post<any>(this.apiUrl, body, { headers }).toPromise();
  }
}
