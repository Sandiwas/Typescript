class SortBinaryArray {
  public static main() {
    let arr: number[] = [0, 0, 0, 1, 0, 1, 0, 1];
    arr = this.sortBinaryArray(arr);
    console.log(arr);
  }

  public static sortBinaryArray(arr: number[]): number[] {
    let index: number = 0;
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] === 0) {
        arr[index++] = arr[i];
      }
    }
    for (let j = index; j < arr.length; j++) {
      arr[j] = 1;
    }

    return arr;
  }
}

SortBinaryArray.main();
