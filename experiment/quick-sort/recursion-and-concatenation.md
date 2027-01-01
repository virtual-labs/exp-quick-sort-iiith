### What is Recursion?

After the array is partitioned, the pivot is in its final position. Quick Sort then sorts the left part (partition 1) and the right part (partition 3) in the same way, by calling itself on each part. The recursion stops when a part has one element or none, because such a part is already sorted.

### What is Concatenation?

Because Quick Sort partitions the array in place, the sorted parts are already next to each other in the array: the left part, then the pivot, then the right part. So no separate concatenation step is needed. Once every part has been sorted, the whole array is sorted.

(Versions of Quick Sort that copy the smaller and larger values into new arrays must join them at the end: sorted left part + pivot + sorted right part. The pseudo-code in the quizzes is written that way.)

### Pictorial Representation of Sorting Array with Quick Sort

The picture uses the same rule as the simulations: the pivot is the middle element of the subarray, and values equal to the pivot go to the right part. Dark green marks the element placed in that row; light green marks elements already in their final positions.

<img src="images/quicksort-recursion.svg" alt="Quick Sort on 7 6 8 5 2 9 1: pivots 5, 2, 7 and 9 are placed in turn, and single elements are already sorted, giving 1 2 5 6 7 8 9"/>
