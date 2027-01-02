PYTHON COACH V2  /  KUHN COMPUTING

Extract this ZIP. Upload the python-coach folder intact beside gcse.html and index.html.
Upload gcse.html for the updated card if your site still uses the supplied GCSE page.
If you have edited that page since V1, keep your changes and point the existing Python Coach card to python-coach/index.html.
The small python_coach.html redirects the old link. Upload it to replace V1 after the folder is in place.
Keep your existing resources.js and other site files. Test on the same domain and browser profile used for V1.
The first download includes the Python runtime. The lesson uses no paid AI or accounts.

Adding a question
1. Open python-coach/questions/foundation.js, intermediate.js or advanced.js in a text editor.
2. Copy one entire object inside registerQuestions([...]). Separate objects with a comma.
3. Give it a new unique numeric id. Use 30 for the first addition (displayed as 31).
   Never change or reuse IDs 0–29. IDs also identify local progress.
4. Set level to Foundation, Intermediate or Advanced. Supply name, brief, topics, skills,
   code, three progressive hints and exactly five cases. Use the existing topic spellings
   for matching filters. New topics appear automatically. Use double-quoted strings.
5. Each case takes an array of input lines as strings and one output string.
   Use backslash-n between output lines. Add an optional hint to a boundary case.
   E.g. {"inputs":["10"],"output":"0","hint":"Should exactly 10 count?"}
   The code field holds the model answer. Tests use the stored expected output.
6. skills is a list of required syntax checks. Supported values are loop, selection,
   list, nested and function. Use [] if any approach is acceptable. Topic tags
   describe practice opportunities. They do not force a particular solution.
7. Save, open python-coach/index.html and check the new model answer. Try a deliberate
   mistake. For future question edits upload just the changed question file.

Technical notes
index.html is the page. coach.css controls styling. coach.js handles practice and progress.
schema.js registers and validates questions. runtime/ contains bundled CodeMirror and
Pyodide including the Python execution worker. No npm, build step or external CDN needed.
Browser storage is local and can be cleared. An offline preview and a hosted URL do not
share storage. Checks and first-pass information start with V2. Unassisted is only a
local indicator. Solutions and tests can be inspected. Use for practice, not invigilated exams.
