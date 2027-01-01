### Pivot Selection in QuickSort

QuickSort is a **Divide and Conquer algorithm** that works by selecting a 'pivot' element and partitioning the array around it. The choice of pivot significantly affects the algorithm's performance.

#### Common Pivot Selection Strategies

1. **First Element as Pivot**

   - Simple to implement
   - Poor performance on arrays that are already sorted or sorted in reverse

2. **Last Element as Pivot**

   - Simple to implement, and common in textbook implementations
   - Also poor on arrays that are already sorted or sorted in reverse

3. **Middle Element as Pivot** (used in this experiment's simulations)

   - Picks the element at index $\lfloor (left + right) / 2 \rfloor$ of the subarray
   - Works well on arrays that are already sorted or nearly sorted

4. **Random Element as Pivot**

   - Provides good average-case performance
   - Makes the worst case very unlikely for any particular input

5. **Median as Pivot**
   - Best theoretical choice, because it always splits the subarray into two equal halves
   - Requires additional computation to find the median (in practice, the median of the first, middle and last elements is often used instead)

#### Pictorial Representation of Pivot Selection

<img src="images/pivot-selection-strategies.svg" alt="The array 7 6 8 5 2 9 1 with the pivot chosen as the first element 7, the last element 1, the middle element 5, a random element 8, and the median value 6"/>

---

### Array Partitioning Process

**Goal:** Given a subarray and a pivot, rearrange the subarray so that:

- All elements less than the pivot are on its left
- The pivot is in its correct sorted position
- All elements greater than or equal to the pivot are on its right

In this experiment, elements equal to the pivot go to the right part, as in the simulations.

#### Three-Part Division

After partitioning, the subarray is divided into three sections:

| **Partition 1**  | **Partition 2** | **Partition 3**  |
| ---------------- | --------------- | ---------------- |
| Elements &lt; pivot | Pivot element   | Elements ≥ pivot |

---

### Partitioning Algorithm Steps

These are the steps followed by the simulations in this experiment.

#### Step 1: Select the Pivot and Move It to the End

Choose the middle element of the subarray as the pivot and swap it with the last element, so that it is out of the way during partitioning.

#### Step 2: Initialize the Bounds

- **Left bound:** the first element of the subarray
- **Right bound:** the element just before the pivot

#### Step 3: Move the Bounds

- Move the left bound to the right while its value is **less than** the pivot. It stops at a value greater than or equal to the pivot.
- Move the right bound to the left while its value is **greater than or equal to** the pivot, without crossing the left bound. It stops at a value less than the pivot.

#### Step 4: Swap or Finish

- **If the right bound is still to the right of the left bound:** swap the two values and repeat Step 3.
- **Otherwise the bounds have crossed:** partitioning is complete. The left bound is now at the first position of the right part.

#### Step 5: Place the Pivot

Swap the pivot (at the end of the subarray) with the value at the left bound. The pivot is now in its final sorted position.

---

### Example Walkthrough

This is the example shown in the **Demo : Partition** simulation.

**Initial array:** `[76, 6, 57, 88, 85, 42, 83, 73, 48, 60]`, with the pivot `60` already moved to the right end.

1. The left bound starts at index 0 (76) and the right bound at index 8 (48).
2. 76 ≥ 60, so the left bound stays. 48 &lt; 60, so the right bound stays. Swap them: `[48, 6, 57, 88, 85, 42, 83, 73, 76, 60]`.
3. The left bound moves past 6 and 57 and stops at 88 (index 3). The right bound moves past 76, 73 and 83 and stops at 42 (index 5). Swap them: `[48, 6, 57, 42, 85, 88, 83, 73, 76, 60]`.
4. The left bound stops at 85 (index 4). The right bound moves past 88 and 85 to index 3, so the bounds have crossed.
5. Swap the pivot into index 4: `[48, 6, 57, 42, 60, 88, 83, 73, 76, 85]`. Every value to the left of 60 is smaller than 60, and every value to the right is at least 60.

#### Pictorial Representation of Partitioning Process

<img src="images/partition-steps.svg" alt="The five partitioning steps for the array 76 6 57 88 85 42 83 73 48 60 around the pivot 60"/>

---

### Key Points to Remember

✅ **Partitioning is the core operation** in QuickSort  
✅ **Pivot choice affects performance** - a middle or random pivot avoids the worst case on sorted input  
✅ **In-place partitioning** uses constant extra space  
✅ **After partitioning**, the pivot is in its final sorted position  
✅ **Recursively apply** to the subarrays on both sides of the pivot

---

### Time Complexity

- **Best/Average Case:** $O(n \log n)$ - when the pivot divides the array roughly equally
- **Worst Case:** $O(n^2)$ - when the pivot is always the smallest or largest element
- **Space Complexity:** $O(\log n)$ on average, $O(n)$ in the worst case - due to the recursive call stack
