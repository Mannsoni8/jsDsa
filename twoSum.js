let nums = [2, 7, 11, 15];
let target = 9;

function twoSum(nums, target) {
  const map = new Map();

  for (let i = 0; i < nums.length; i++) {
    let com = target - nums[i];

    if (map.has(com)) {
      return [map.get(com), i];
    }

    map.set(nums[i], i);
  }

  return [];
}

console.log(twoSum(nums, target));
