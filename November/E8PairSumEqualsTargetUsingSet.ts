class PairOfSumUsingSet {
  public static main() {
    let arr: number[] = [2, 2, 7, 5, 3, 8];
    let target: number = 10;
    this.pairOfSum(arr,target)
  }

  public static pairOfSum(arr: number[], target: number) {
    let mySet: Set<number> = new Set<number>();
    for (let i = 0; i < arr.length; i++) {
      let diff = target - arr[i];
      if (mySet.has(diff)) {
        console.log(`${arr[i]} + ${diff} = ${target}`);
      }
      mySet.add(arr[i]);
    }
  }
}

PairOfSumUsingSet.main();
