const binarySearch = (arr, target) => {
  let left = 0;
  let right = arr.length - 1;
  result = -1;
  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) {
      result = mid;
      // right = mid - 1; //for most left index
      // left = mid + 1; //for most right index
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return result;
};

console.log(binarySearch([2, 4, 4, 6, 8, 10], 4));
