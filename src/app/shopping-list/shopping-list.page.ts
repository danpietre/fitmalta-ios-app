// @ts-ignore
import { Component, OnInit } from '@angular/core';
import { Storage } from '@ionic/storage';
import { ApiService } from '../services/api.service';
import { UiService } from '../services/ui.service';

interface Item {
  id: string;
  name: string;
  qty: string;
  is_done: boolean;
  food_labels: string[];
}

interface Category {
  key: string;
  value: Item[];
}

@Component({
  selector: 'app-shopping-list',
  templateUrl: './shopping-list.page.html',
  styleUrls: ['./shopping-list.page.scss'],
})
export class ShoppingListPage implements OnInit {
  shoppingList: Item[] = [];
  categories: Category | undefined;

  constructor(
    private api: ApiService,
    private ui: UiService,
    private storage: Storage
  ) { }

  ngOnInit() {
    this.loadShoppingList();
    this.api.recordActivity('viewed-shopping-list');
  }

  ionViewWillEnter() {
    this.loadShoppingList();
  }

  loadShoppingList() {
    this.storage.get('shopping_list').then((res: Item[]) => {
      this.shoppingList = res;
      this.compileCategories();
    });
  }

  compileCategories() {
    this.categories = {
      // @ts-ignore
      'Others': [],
      'done': [],
    };

    for (let i = 0; i < this.shoppingList.length; i++) {
      const item = this.shoppingList[i];
      const c = item.food_labels?.find((f: any) => parseInt(f.is_shopping_list_category, 10) === 1);

      if (!c) {
        if (!item.is_done) {
          // @ts-ignore
          this.categories['Others'].push(item);
        }
      } else {
        // @ts-ignore
        if (!this.categories[c.name]) {
          // @ts-ignore
          this.categories[c.name] = [];
        }

        if (!item.is_done) {
          // @ts-ignore
          this.categories[c.name].push(item);
        }
      }
    };
  }

  delete(item: Item) {
    this.ui.showConfirm(
      'Deleting Shopping Item',
      'Are you sure you want to remove this item from your shopping list?',
      [
        {
          text: 'Cancel',
          cssClass: '',
          handler: () => {
          }
        },
        {
          text: 'Remove',
          handler: () => {
            this.ui.showLoading('Removing Item');
            this.api.removeShoppingItem(item).then((res) => {
              this.loadShoppingList();
              this.ui.hideLoading();
            });
          },
          cssClass: '',
        },
      ]
    );
  }

  toggleItem(item: Item) {
    this.api.toggleShoppingItem(item).then((res) => {
      this.compileCategories();
    });
  }

  clearShoppingList() {
    this.ui.showConfirm(
      'Clearing Shopping List',
      'Are you sure you want to remove all items from your shopping list?',
      [
        {
          text: 'Cancel',
          cssClass: '',
          handler: () => {
          }
        },
        {
          text: 'Yes',
          cssClass: '',
          handler: () => {
            this.shoppingList.forEach((item: Item) => {
              this.api.removeShoppingItem(item.id).then((res) => {
                this.shoppingList = this.shoppingList.filter((e) => e.id !== item.id);
                this.compileCategories();
              });
            });
          },
        },
      ]
    );
  }

  clearDoneShoppingList() {
    this.ui.showConfirm(
      'Clearing Shopping List',
      'Are you sure you want to remove ticked off items from your shopping list?',
      [
        {
          text: 'Cancel',
          cssClass: '',
          handler: () => {
          }
        },
        {
          text: 'Yes',
          cssClass: 'primary',
          handler: () => {
            this.shoppingList
              .filter((e) => e.is_done)
              .forEach((item: Item) => {
                this.api.removeShoppingItem(item.id).then((res) => {
                  const index = this.shoppingList.findIndex((e) => e.id === item.id);
                  if (index !== -1) {
                    this.shoppingList.splice(index, 1);
                  }
                });
              });
          },
        },
      ]
    );
  }

  sendShoppingList() {
    this.ui.showConfirm(
      'Email Shopping List',
      'Are you sure you want to email your shopping list?',
      [
        {
          text: 'Cancel',
          cssClass: '',
          handler: () => {
          }
        },
        {
          text: 'Yes',
          cssClass: 'primary',
          handler: () => {
            this.api.sendShoppingList().then((res) => {
              this.ui.showToast('Your shopping list was emailed successfully', 'success', [], 2000);
            });
          },
        },
      ]
    );
  }

  get doneItems() {
    return this.shoppingList.filter((e) => e.is_done);
  }
}
