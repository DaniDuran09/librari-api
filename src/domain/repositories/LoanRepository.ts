import {Loan} from "../entities/Loan.js";

export interface LoanRepository{
    create(loan:Loan): Promise<Loan>;
    countActiveLoansByUser(userId: number): Promise<number>;
    findActiveLoanByBook(bookId: number): Promise<Loan | null>;
}