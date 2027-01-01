class DuplicateElementInUsingSet {
  public static main(): void {
    const arr: number[] = [1, 2, 3, 4, 5, 2, 6, 3, 1];
    this.findDuplicateOccurance(arr);
  }

  public static findDuplicateOccurance(arr: number[]) {
    let mySet: Set<number> = new Set<number>();
    let duplicate: number[] = new Array<number>();

    for (let ele of arr) {
      if (mySet.has(ele)) {
        duplicate.push(ele);
      } else {
        mySet.add(ele);
      }
    }
    console.log(mySet);
    console.log("Converting into array : ",Array.from(mySet))  ;  //  Array.from() → Converts an iterable (like Set) into an array.
    console.log("Duplicate Element in Array :",duplicate.join(" "));
    
  }
}

DuplicateElementInUsingSet.main();
