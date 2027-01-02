class SwapNumber {
  public static main(): void {
    let x = 100;
    let y = 200;

    x = x + y;
    y = x - y;
    x = x - y;

    console.log("x =" + x);
    console.log("y = " + y);
  }
}


SwapNumber.main();