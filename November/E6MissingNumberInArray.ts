class MissingNumberInArra {
  public static main(): void {
    let arr: number[] = [5, 2, 1, 6, 5, 3];
    this.sort(arr);
    this.missingNumberInArray(arr);
  }
  public static missingNumberInArray(arr: number[]) {
    if (arr.length < 2) {
      console.log("Invalid input");
      return;
    }
    let missing: number = 1;
    for (let i = 0; i < arr.length; i++) {
      if (i > 0 && arr[i] === arr[i - 1]) {
        continue;
      }
      if (arr[i] !== missing) {
        console.log("Missing number in array is : ", missing);
        return;
      }
      missing++;
    }
    console.log("If missing number not in arrays : ", missing);
  }

  public static sort(arr: number[]) {
    let n: number = arr.length;
    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        if (arr[j] > arr[j + 1]) {
          let temp = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = temp;
        }
      }
    }
  }
}

MissingNumberInArra.main();
