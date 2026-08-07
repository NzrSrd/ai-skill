/* Reusable quiz widget for lessons in this workspace.
 *
 * Markup contract:
 *
 *   <div class="quiz">
 *     <p class="q">Question text</p>
 *     <ol class="options">
 *       <li data-correct><span class="opt">answer text</span>
 *         <span class="why">shown after answering</span></li>
 *       <li><span class="opt">answer text</span>
 *         <span class="why">why this is wrong</span></li>
 *     </ol>
 *     <div class="explain">Full explanation, revealed after answering.</div>
 *   </div>
 *
 * Answers should be equal in length and formatting so the shape of an option
 * never leaks which one is right.
 *
 * Behaviour: first click locks the question and reveals feedback immediately —
 * the tightest feedback loop available without a server.
 */
(function () {
  "use strict";

  function initQuiz(quiz) {
    var options = Array.prototype.slice.call(
      quiz.querySelectorAll("ol.options > li")
    );
    if (!options.length) return;

    options.forEach(function (option) {
      option.setAttribute("role", "button");
      option.setAttribute("tabindex", "0");

      function choose() {
        if (quiz.classList.contains("answered")) return;
        quiz.classList.add("answered");

        var right = option.hasAttribute("data-correct");
        option.classList.add(right ? "correct" : "wrong");

        options.forEach(function (other) {
          if (other === option) return;
          other.removeAttribute("tabindex");
          if (other.hasAttribute("data-correct")) {
            other.classList.add("correct");
          } else {
            other.classList.add("dim");
          }
        });

        quiz.dispatchEvent(
          new CustomEvent("quiz:answered", { bubbles: true, detail: { correct: right } })
        );
      }

      option.addEventListener("click", choose);
      option.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          choose();
        }
      });
    });
  }

  function init() {
    document.querySelectorAll(".quiz").forEach(initQuiz);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
