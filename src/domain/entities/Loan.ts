import {LoanStatus} from "../enums/LoanStatus.js";

export class Loan{
    constructor(
        public id:number | null,
        public userId : number,
        public bookId: number,
        public status: LoanStatus
    ) {}
}