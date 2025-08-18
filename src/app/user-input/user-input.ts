import { Component, Output, EventEmitter, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CalculateService } from '../calculate.service';
import { UserInputData } from '../input.model';


@Component({
  selector: 'app-user-input',
  imports: [FormsModule],
  templateUrl: './user-input.html',
  styleUrl: './user-input.css'
})
export class UserInput {
  serviceCalculate = inject(CalculateService);
  @Output() calculate = new EventEmitter<void>();

  initialInvestment!: number;
  annualInvestment!: number;
  expectedReturn!: number;
  duration!: number;


  onSubmit() {
    this.serviceCalculate.setUserInput(this.initialInvestment, this.annualInvestment, this.expectedReturn, this.duration);
    this.calculate.emit();
  }
}
