# Test note: three-question quiz

**Run 1 (all correct):** I chose h1, CSS and JavaScript. Each question showed "Correct!" and the final result was **Score: 3 out of 3**.

**Run 2 (mixed answers):** I chose p (wrong), CSS (right) and HTML (wrong). The wrong ones showed "Incorrect. The right answer is ..." and the final result was **Score: 1 out of 3**.

**Boundary case:** I clicked Next without choosing an answer and the quiz stayed on the same question with the message "Please choose an answer first." I also clicked answers more than once on one question, and it was counted only once.

**One decision:** I use an `answered` flag and disable the buttons after the first click, so a question can only be counted once.

**One thing I learned:** I learned how to use an array of questions to build the buttons with JavaScript and how to keep a score that changes as the user answers.
