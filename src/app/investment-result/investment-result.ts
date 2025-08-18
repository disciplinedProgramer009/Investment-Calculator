import { Component, inject } from '@angular/core';
import { CalculateService } from '../calculate.service';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-investment-result',
  imports: [DecimalPipe],
  templateUrl: './investment-result.html',
  styleUrl: './investment-result.css'
})
export class InvestmentResult {
  calculateService = inject(CalculateService);
  // investmentData!: {year: number; interest: number; valueEndOfYear: number; annualInvestment: number; totalInterest: number; totalAmountInvested: number}[];

  // ngOnInit(){
  //   this.investmentData = this.calculateService.calculateInvestment();
  // }
}
