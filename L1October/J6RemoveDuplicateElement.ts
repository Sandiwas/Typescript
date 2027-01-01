class RemoveDuplicateElement {
  public static main() {
    const arr: number[] = [1, 2, 3, 4, 5, 2, 6, 3, 1, 1];
    this.removeDuplicateElement(arr);
  }
  public static removeDuplicateElement(arr: number[]) {
    let result: number[] = [];
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] === -1) {
        continue;
      }
      for (let j = i + 1; j < arr.length; j++) {
        if (arr[i] === arr[j]) {
          arr[j] = -1;
        }
      }
      if (arr[i] !== -1) {
        result.push(arr[i]);
      }
    }
    console.log(result);
  }
}

RemoveDuplicateElement.main();
