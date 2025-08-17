import { Injectable } from '@angular/core';
import { Glassfy, GlassfyOffering, GlassfySku, GlassfyTransaction } from 'capacitor-plugin-glassfy';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  offerings: any;

  constructor() { }

  async initGlassfy() {
    try {
      await Glassfy.initialize({
        apiKey: 'aef06abd2d684487a416b14aefcc8332',
        watcherMode: false,
      });

      const offerings = await Glassfy.offerings();
      this.offerings = offerings.all;
    } catch (e) {
      alert(e)
    }
  }
}