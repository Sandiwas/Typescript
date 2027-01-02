class SwapNumber {
  public static main(): void {
    let x = 100;
    let y = 200;
    let z: number;

    z = x;
    x = y;
    y = z;

    console.log("x =" + x);
    console.log("y = " + y);
  }
}

SwapNumber.main();
