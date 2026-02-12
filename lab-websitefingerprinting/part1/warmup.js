const runs = 10;

function measureOneLine() {
  const LINE_SIZE = 16; // 128/sizeof(double) Note that js treats all numbers as double
  let result = [];

  // Fill with -1 to ensure allocation
  const M = new Array(runs * LINE_SIZE).fill(-1);

  for (let i = 0; i < runs; i++) {
    const start = performance.now();
    let val = M[i * LINE_SIZE];
    const end = performance.now();

    result.push(end - start);
  }

  return result;
}

function measureNLines() {
  let result = [];

  // TODO: Exercise 1-1
  const N = 100;
  const LINE_SIZE = 16;
  const M = new Array(N * LINE_SIZE).fill(-1);

  for (let i = 0; i < 10; i++){
    const start = performance.now();
    for (let j = 0; j < N; j++){
      let val = M[j * LINE_SIZE]
    }
    const end = performance.now()
    result.push(end - start)
  }
  console.log(median(result))
  return result;
}

function median(arr) {
  if (arr.length === 0) return null;

  const nums = [...arr].sort((a, b) => a - b);
  const n = nums.length;
  const mid = Math.floor(n / 2);

  if (n % 2 === 0) {
    return (nums[mid - 1] + nums[mid]) / 2;
  }

  return nums[mid];
}


document.getElementById(
  "exercise1-values"
).innerText = `1 Cache Line: [${measureOneLine().join(", ")}]`;

document.getElementById(
  "exercise2-values"
).innerText = `N Cache Lines: [${measureNLines().join(", ")}]`;
