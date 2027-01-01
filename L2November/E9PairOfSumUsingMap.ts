class SumOfPairUsingMap {
  public static main(): void {
    let arr: number[] = [2, 2, 7, 5, 3, 8];
    let target: number = 10;
    this.pairOfSum(arr, target);
  }
  public static pairOfSum(arr: number[], target: number) {
    let map: Map<number, number> = new Map<number, number>();
    for (let i = 0; i < arr.length; i++) {
      let diff = target - arr[i];
      if (map.has(diff)) {
        console.log(`${map.get(diff)!} : ${i}`);
      }
      map.set(arr[i], i);
    }
  }
}
SumOfPairUsingMap.main();
