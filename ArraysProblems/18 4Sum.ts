
function fourSum(nums: number[], target: number): number[][] {
    const resultado: number[][] = [];

    nums.sort((a, b) => a - b);

    const n = nums.length;

    for (let i = 0; i < n - 3; i++) {

        // Evitar duplicados del primer número
        if (i > 0 && nums[i] === nums[i - 1]) continue;

        for (let j = i + 1; j < n - 2; j++) {

            // Evitar duplicados del segundo número
            if (j > i + 1 && nums[j] === nums[j - 1]) continue;

            let left = j + 1;
            let right = n - 1;

            while (left < right) {

                const suma =
                    nums[i] +
                    nums[j] +
                    nums[left] +
                    nums[right];

                if (suma === target) {

                    resultado.push([
                        nums[i],
                        nums[j],
                        nums[left],
                        nums[right]
                    ]);

                    left++;
                    right--;

                    // Evitar duplicados del tercer número
                    while (
                        left < right &&
                        nums[left] === nums[left - 1]
                    ) {
                        left++;
                    }

                    // Evitar duplicados del cuarto número
                    while (
                        left < right &&
                        nums[right] === nums[right + 1]
                    ) {
                        right--;
                    }

                } else if (suma < target) {
                    left++;
                } else {
                    right--;
                }
            }
        }
    }

    return resultado;
}