import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { AddExpense } from './components/add-expense/add-expense';
import { ExpenseList } from './components/expense-list/expense-list';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'add', component: AddExpense },
  { path: 'expenses', component: ExpenseList },
];
