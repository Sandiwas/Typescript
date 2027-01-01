class SwapNumberUsingThirdVariable {
  public static main(): void {
    this.swapNumber();
  }

  public static swapNumber() {
    let x: number = 100;
    let y: number = 200;
    let z: number;

    z = x;
    x = y;
    y = z;
    console.log("x : " + x);
    console.log("y : " + y);
  }
}


SwapNumberUsingThirdVariable.main();