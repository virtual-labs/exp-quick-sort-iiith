### Demonstration of Quick Sort Concept

<iframe src="https://www.youtube.com/embed/lp-D5tIHr7A" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>

### What is Quick Sort?

Quick Sort is one of the sorting algorithms in data structures which uses Divide and Conquer strategy (it divides the given array into two smaller sub-arrays and sort them individually) in a recursive way.

In this experiment whenever we mention sorting it means sorting in ascending order.

In quicksort we select an element in the array and put that element in its sorted position. We call this element the 'Pivot'. An element is in its sorted position when all elements less than it are on its left side of the array and all elements greater than or equal to it are on its right side.

**Partition 1 (elements &lt; pivot) | Pivot | Partition 2 (elements ≥ pivot)**

After doing this, we will recursively do the same thing for all elements in the left part and all elements in the right part individually (elements in the left part never cross the position of the pivot, because they are less than the pivot; similarly, elements in the right part are greater than or equal to the pivot). This reduces the number of elements we have to check in further steps.

### Steps to Sort an Unsorted Array with Quick Sort Algorithm

- **Pivot Selection and Partition** : Selects an element for partitioning around it and partition the array into two parts such that the left part contains elements less than the pivot and the right part contains elements greater than or equal to the pivot.

- **Recursion in Quick Sort** : Recursively executes the above step on both partitions (left and right) individually until they are sorted.

- **Concatenation of the Sub-Arrays** : Because the partitioning is done in place, the sorted parts are already in order in the array, so nothing needs to be joined. (Versions that copy the parts into new arrays join them as left part + pivot + right part.)
