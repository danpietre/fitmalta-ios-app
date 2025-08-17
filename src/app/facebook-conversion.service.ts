// facebook-conversions.service.ts
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class FacebookConversionsService {
  private pixelId = '1357916498749940';
  private accessToken = 'EAAJCZASpVpWMBO9U1gKGe9WNyk0c2UZC54bUnZCg7348dDMkZCpb5MZCRAAFKEbdDjgHhRFemfq7r4ExpEHIuVdFtYEhheCSRcbMWFDb0vZBywKZB6jnkOKUE35xMhu45fsamXn6rtzwEKdBxP3ZAPmclbWCvwr3hD2DroPUEKwCRA7NJ84MZCLPUZCFKsv98Q0ZAYDVwZDZD';
  
  constructor(private http: HttpClient) { }

  sendEvent(eventName: string, userData?: any) {
    const url = `https://graph.facebook.com/v18.0/${this.pixelId}/events?access_token=${this.accessToken}`;
alert(`Sending event: ${eventName} with user data: ${JSON.stringify(userData)}`);
    if (userData?.email) {
      this.sha256(userData.email).then((hashedEmail) => {
        const payload = {
          data: [
            {
              event_name: eventName,
              event_time: Math.floor(Date.now() / 1000),
              event_id: this.generateEventId(),
              user_data: {
                em: [hashedEmail],
              },
              action_source: 'website',
              event_source_url: 'https://fitmalta.com',
            }
          ]
        };
alert(`Payload: ${JSON.stringify(payload)}`);
        return this.http.post(url, payload).subscribe((response => {
          alert('Facebook event sent successfully:' + JSON.stringify(response));
        }), (error) => {
          alert('Error sending Facebook event:' + JSON.stringify(error));
        });
      });
    }
  }

  generateEventId(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
      const r = crypto.getRandomValues(new Uint8Array(1))[0] % 16;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }

  // sha256 hash function
  sha256(ascii: string): Promise<string> {
    const msgUint8 = new TextEncoder().encode(ascii);
    return crypto.subtle.digest('SHA-256', msgUint8).then((hashBuffer) => {
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray.map(b => ('00' + b.toString(16)).slice(-2)).join('');
      return hashHex;
    });
  }

}
