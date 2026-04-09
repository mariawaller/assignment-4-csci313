import { Injectable, signal, computed } from '@angular/core';
import { Expense, ExpenseCategory } from '../models/expense';

@Injectable({ providedIn: 'root' })
export class ExpenseService {
  expenses = signal<Expense[]>([]);

  categories = signal<ExpenseCategory[]>([
    'Work',
    'Personal',
    'Grocery',
    'Utilities',
    'Shopping',
    'Travel',
    'Food',
  ]);

  totalExpense = computed(() => this.expenses().reduce((sum, e) => sum + e.amount, 0));
  count = computed(() => this.expenses().length);
  highest = computed(() => {
    const prices = this.expenses().map((e) => e.amount);
    return prices.length > 0 ? Math.max(...prices) : 0;
  });
  average = computed(() => (this.count() > 0 ? this.totalExpense() / this.count() : 0));

  addExpense(item: Expense) {
    this.expenses.update((all) => [...all, item]);
  }

  deleteExpense(id: string) {
    this.expenses.update((all) => all.filter((e) => e.id !== id));
  }
}
