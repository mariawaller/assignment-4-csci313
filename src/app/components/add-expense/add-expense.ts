import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ExpenseService } from '../../services/expense-service';

@Component({
  selector: 'app-add-expense',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-expense.html',
})
export class AddExpense {
  service = inject(ExpenseService);
  router = inject(Router);

  title = '';
  amount = 0;
  category = 'Food';

  save() {
    const newEntry = {
      id: Date.now().toString(),
      title: this.title,
      amount: this.amount,
      category: this.category as any,
    };

    this.service.addExpense(newEntry);
    this.router.navigate(['/expenses']);
  }
}
