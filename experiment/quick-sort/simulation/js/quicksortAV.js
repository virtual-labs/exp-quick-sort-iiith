//Comments Dictionary
comments = {
  "av_c1": "Done sorting!",
  "av_c2": "Select the pivot.",
  "av_c3": "Move the pivot to the end.",
  "av_c4": "Partition the subarray.",
  "av_c5": "When the right bound crosses the left bound, all elements to the left of the left bound are less than the pivot and all elements to the right are greater than or equal to the pivot.",
  "av_c6": "Move the pivot to its final location.",
  "av_c7": "Left sublist contains a single element which means it is sorted.",
  "av_c8": "Call quicksort on the left sublist.",
  "av_c9": "Right sublist contains a single element which means it is sorted.",
  "av_c10": "Call quicksort on the right sublist.",
  "av_c11": "Move the left bound to the right until it reaches a value greater than or equal to the pivot.",
  "av_c12": "Step right.",
  "av_c13": "That is as far as we go this round.",
  "av_c14": "Move the right bound to the left until it crosses the left bound or finds a value less than the pivot.",
  "av_c15": "Step left.",
  "av_c16": "Swap the selected values.",
  "av_c17": "Bounds have crossed.",
  "av_c18": "Here is a visualization of the entire Quicksort process."
};

// One observation per JSAV step: stepComments[k] is shown when the
// animation is at step k. The messages follow JSAV's own step counter, so
// they stay in step with the picture even if Next is clicked during an
// animation (JSAV ignores such clicks).
var stepComments = [];
var pendingComment = "";
var currentStepIndex = 0;

const displayComment = function(str){
  $('#ins').html(str);
};

// Add text to the message of the step that is being recorded
function addComment(text) {
  pendingComment = pendingComment ? pendingComment + " " + text : text;
}

// True when the animation is at its last step (or nothing is set up)
function quickSortAtEnd() {
  return currentStepIndex >= stepComments.length - 1;
}

// Clear all recorded observations (used by Setup and Reset)
function clearQuickSortComments() {
  stepComments = [];
  pendingComment = "";
  currentStepIndex = 0;
  displayComment("");
}

/*global alert: true, ODSA, console */
$(document).ready(function() {
  "use strict";
  var av;   // for JSAV library object

  // Load the config object with interpreter and code created by odsaUtils.js
  var config = ODSA.UTILS.loadConfig(),
      interpret = config.interpreter,       // get the interpreter
      settings = config.getSettings();      // Settings for the AV

  // add the array layout setting preference
  var arrayLayout = settings.add("layout", {type: "select",
    options: {bar: "Bar", array: "Array"},
    label: "Array layout: ", value: "array"});

  // Initialize the arraysize dropdown list
  ODSA.AV.initArraySize(5, 12, 8);

  // Execute the "Run" button function
  function runIt() {
    var arrValues = ODSA.AV.processArrayValues();

    // If arrValues is null, the user gave us junk which they need to fix
    if (arrValues) {
      ODSA.AV.reset(true);
      av = new JSAV($(".avcontainer"), {settings: settings});
      stepComments = ["This is the array to be sorted. Click Next to start."];
      pendingComment = "";
      currentStepIndex = 0;
      // Show the observation of the step JSAV is displaying, and disable
      // Next at the last step
      av.container.on("jsav-updatecounter", function (e, current) {
        currentStepIndex = current - 1;
        displayComment(stepComments[Math.min(currentStepIndex, stepComments.length - 1)] || "");
        $("#next").prop("disabled", quickSortAtEnd()).toggleClass("is-disabled", quickSortAtEnd());
      });

      // Initialize the original array
      var arr = av.ds.array(arrValues, {indexed: true, layout: arrayLayout.val()});
      //av.umsg(interpret("av_c18"));
      av.displayInit();

      quicksort(arr, 0, arr.size() - 1);

      // Final step: every element is in its sorted position
      for (var i = 0; i < arr.size(); i++) {
        arr.addClass(i, "deemph");
      }
      addComment(comments["av_c1"]);
      step();
      av.recorded(); // mark the end
      currentStepIndex = 0;
      displayComment(stepComments[0]);
    }
  }

  // Record a step together with its observation
  function step() {
    stepComments.push(pendingComment);
    pendingComment = "";
    av.step();
  }

  function quicksort(arr, left, right) {
    //av.umsg(interpret("av_c2"));
    addComment(comments["av_c2"]);

    var pivotIndex = Math.floor((left + right) / 2);
    arr.addClass(pivotIndex, "processing");
    step();

    //av.umsg(interpret("av_c3"));
    addComment(comments["av_c3"]);
    arr.swapWithStyle(pivotIndex, right);
    step();

    //av.umsg(interpret("av_c4"));
    addComment(comments["av_c4"]);
    arr.setLeftArrow(left);
    arr.setRightArrow(right - 1);
    step();
    // finalPivotIndex will be the final position of the pivot
    var finalPivotIndex = partition(arr, left, right - 1, arr.value(right));

    //av.umsg(interpret("av_c5"));
    addComment(comments["av_c5"]);
    step();

    //av.umsg(interpret("av_c6"));
    addComment(comments["av_c6"]);
    arr.toggleArrow(finalPivotIndex);
    arr.swapWithStyle(right, finalPivotIndex);
    arr.removeClass(finalPivotIndex, "processing");
    arr.addClass(finalPivotIndex, "deemph");
    step();

    // Sort left partition
    var subArr1 = arr.slice(left, finalPivotIndex);
    if (subArr1.length === 1) {
      //av.umsg(interpret("av_c7"));
      addComment(comments["av_c7"]);
      arr.toggleArrow(finalPivotIndex - 1);
      step();
      arr.toggleArrow(finalPivotIndex - 1);
      arr.addClass(left, "deemph");
    } else if (subArr1.length > 1) {
      //av.umsg(interpret("av_c8"));
      addComment(comments["av_c8"]);
      step();
      quicksort(arr, left, finalPivotIndex - 1);
    }

    // Sort right partition
    var subArr2 = arr.slice(finalPivotIndex + 1, right + 1);
    if (subArr2.length === 1) {
      //av.umsg(interpret("av_c9"));
      addComment(comments["av_c9"]);
      arr.toggleArrow(finalPivotIndex + 1);
      step();
      arr.toggleArrow(finalPivotIndex + 1);
      arr.addClass(finalPivotIndex + 1, "deemph");
    } else if (subArr2.length > 1) {
      //av.umsg(interpret("av_c10"));
      addComment(comments["av_c10"]);
      step();
      quicksort(arr, finalPivotIndex + 1, right);
    }
  }

  function partition(arr, left, right, pivotVal) {
    var origLeft = left;

    while (left <= right) {
      // Move the left bound inwards
      //av.umsg(interpret("av_c11"));
      addComment(comments["av_c11"]);
      step();
      while (arr.value(left) < pivotVal) {
        //av.umsg(interpret("av_c12"));
        addComment(comments["av_c12"]);
        arr.clearLeftArrow(left);
        left++;
        arr.setLeftArrow(left);
        step();
      }

      arr.highlight(left);
      //av.umsg(interpret("av_c13"));
      addComment(comments["av_c13"]);
      step();

      // Move the right bound inwards
      //av.umsg(interpret("av_c14"));
      addComment(comments["av_c14"]);
      step();
      // If its desirable to have the right bound continue into sorted sections, replace origLeft with 0
      while ((right > origLeft) && (right >= left) && (arr.value(right) >= pivotVal)) {
        //av.umsg(interpret("av_c15"));
        addComment(comments["av_c15"]);
        arr.clearRightArrow(right);
        right--;
        arr.setRightArrow(right);
        step();
      }

      if (right > left) {
        arr.highlight(right);
        //av.umsg(interpret("av_c13"));
        addComment(comments["av_c13"]);
        step();
        // Swap highlighted elements
        //av.umsg(interpret("av_c16"));
        addComment(comments["av_c16"]);
        arr.swap(left, right);
        step();
        arr.unhighlight([left, right]);
      } else {
        //av.umsg(interpret("av_c17"));
        addComment(comments["av_c17"]);
        arr.unhighlight(left);
        step();
        break;
      }
    }

    // Clear the arrows and mark the final position of the pivot
    arr.clearLeftArrow(left);
    arr.clearRightArrow(right);
    arr.toggleArrow(left);

    // Return first position in right partition
    return left;
  }

  // Connect action callbacks to the HTML entities
  $("#run").click(runIt);
  $("#ssperform").submit(function(evt) {
    evt.stopPropagation();
    evt.preventDefault();
    runIt();
  });
  $("#reset").click(function () {
    ODSA.AV.reset();
    clearQuickSortComments();
  });
});
