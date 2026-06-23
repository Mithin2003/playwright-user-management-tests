import { test } from '@playwright/test';

test('Find second largest number', async () => {

    let arr: number[] = [10, 20, 5, 15, 8];

let first = 0;
let second = 0;

for (let i = 0; i < arr.length; i++) {

    if (arr[i] > first) {
        second = first;
        first = arr[i];
    }

    else if (arr[i] > second && arr[i] != first) {
        second = arr[i];
    }
}

console.log(second);
});