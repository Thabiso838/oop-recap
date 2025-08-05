class User { constructor(name) { this._name = name; 

} get name() { return this._name.toUpperCase(); }
 set name(newName) { if (newName.length < 3) { console.log("Name is too short."); } else {
     this._name = newName; } } }
      const user = new User("John");
       console.log(user.name);
        user.name = "Al";
         user.name = "Alice"; 
         console.log(user.name);





class BankAccount { 
    #balance = 0;
     constructor(owner) {
         this.owner = owner; 
        } 
        deposit(amount) { if (amount <= 0) return console.log("Deposit must be positive"); this.#balance += 
            amount; console.log(`Deposited: ${amount}`); }
             withdraw(amount) { if (amount > this.#balance) { console.log("Insufficient funds"); } else {
                 this.#balance -= amount; console.log(`Withdrew: ${amount}`); } }
                  get balance() { return this.#balance; } }
                   const account = new BankAccount("Thomas");
                    account.deposit(1000); 
                    account.withdraw(500); 
                    console.log(account.balance);