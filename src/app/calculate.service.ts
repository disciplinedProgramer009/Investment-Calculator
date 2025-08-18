import { Injectable } from "@angular/core";
import { UserInputData } from "./input.model";

@Injectable({
  providedIn: 'root'
})
export class CalculateService {
    private initialInvestment!: number;
    private annualInvestment!: number;
    private expectedReturn!: number;
    private duration!: number;

    setUserInput(initialInvestment: number, annualInvestment: number, expectedReturn: number, duration: number){
        this.initialInvestment = initialInvestment;
        this.annualInvestment = annualInvestment;
        this.expectedReturn = expectedReturn;
        this.duration = duration;
    }

    calculateInvestment() {
        const annualData = [];
        let investmentValue = this.initialInvestment;

        for (let i = 0; i < this.duration; i++) {
            const year = i + 1;
            const interestEarnedInYear = investmentValue * (this.expectedReturn / 100);
            investmentValue += interestEarnedInYear + this.annualInvestment;
            const totalInterest =
                investmentValue - this.annualInvestment * year - this.initialInvestment;
            annualData.push({
                year: year,
                interest: interestEarnedInYear,
                valueEndOfYear: investmentValue,
                annualInvestment: this.annualInvestment,
                totalInterest: totalInterest,
                totalAmountInvested: this.initialInvestment + this.annualInvestment * year,
            });
        }

        return annualData;
    }
}