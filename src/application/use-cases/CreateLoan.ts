import {LoanRepository} from "../../domain/repositories/LoanRepository.js";
import {Loan} from "../../domain/entities/Loan.js";
import {LoanStatus} from "../../domain/enums/LoanStatus.js";

export class CreateLoan {
    constructor(private repo: LoanRepository) {}
    async execute(userId:number,bookId:number  ):Promise<Loan>{
        const activeLoans = await this.repo.countActiveLoansByUser(userId);
        if(activeLoans >= 3 ){
            throw new Error("User reached max loans");
        }

        const bookLoan = await this.repo.findActiveLoanByBook(bookId)

        if(bookLoan){
            throw new Error("Book already loaned");
        }
        const loan = new Loan(null,userId,bookId, LoanStatus.ACTIVE);

        return this.repo.create(loan)
    }
}