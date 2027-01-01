### Running Time of Quick Sort

The running time of Quick Sort depends on how evenly each partition divides the array. Partitioning a subarray of $n$ elements takes $O(n)$ time, because every element is compared with the pivot once. What changes from case to case is the number of levels of recursion.

### Best Case Time Complexity Analysis

The best case occurs when every pivot ends up in the middle of its subarray, so each partition produces two parts of about $n/2$ elements. The sizes halve at every level, so there are about $\log_2 n$ levels. The partitions at one level together cover at most $n$ elements, so each level costs $O(n)$.

$$T(n) = 2T(n/2) + O(n) = O(n \log n)$$

### Worst Case Time Complexity Analysis

The worst case occurs when every pivot is the smallest or the largest value of its subarray. One part is then empty and the other holds all the remaining $n - 1$ elements, so only one element is placed per level and there are $n$ levels.

$$T(n) = T(n - 1) + O(n) = n + (n - 1) + \cdots + 1 = O(n^2)$$

Which inputs cause the worst case depends on the pivot rule. If the first or the last element is always the pivot, an array that is already sorted (or sorted in reverse) gives the worst case. The simulations in this experiment use the middle element as the pivot, so a sorted array is instead a best case for them; the worst case still exists, but for other arrangements of the values.

### Average Case Time Complexity Analysis

On average the partitions are not perfectly balanced, but they are rarely as bad as the worst case. Suppose that every partition is only a 1-to-3 split, with $n/4$ elements on one side and $3n/4$ on the other:

$$T(n) = T(n/4) + T(3n/4) + O(n)$$

Each level still costs at most $O(n)$. The largest part shrinks by a factor of $3/4$ at each level, so there are about $\log_{4/3} n$ levels. Since $\log_{4/3} n$ and $\log_2 n$ differ only by a constant factor, the total is still $O(n \log n)$. The same reasoning applies to any split by a constant ratio, which is why the average-case running time of Quick Sort is $O(n \log n)$.

### Space Complexity Analysis

Quick Sort partitions the array in place, so apart from a few variables it needs no extra array. The extra space comes from the recursion: each pending call is kept on the call stack.

- With balanced partitions the recursion depth is about $\log_2 n$, so the extra space is $O(\log n)$.
- In the worst case the recursion depth is $n$, so the extra space is $O(n)$.

(An implementation that always recurses into the smaller part first, and handles the larger part with a loop, keeps the stack at $O(\log n)$ even in the worst case.)
