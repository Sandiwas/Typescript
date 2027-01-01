class Factorial {
  public static main(): void {
    let n: number = 5;
    this.factorial(n);
  }

  public static factorial(n: number) {
    let fact: number = 1;
    for (let i = 1; i <= n; i++) {
      fact = fact * i;
    }
    console.log(`factorial of ${n} is : ${fact}`);
    
  }
}


Factorial.main();