### Code Review: Saniya

Saniya, you have a decent understanding of basic DOM manipulation and event listeners, but your implementation is severely lacking in data handling and structural best practices. You have several logic gaps in your JavaScript, invalid HTML structures, and your Java submission is just a boilerplate file reader that completely misses the core requirements.

Let's break down the modules.

**Student Dashboard (Web)**
Your dashboard logic has several critical flaws.

First, your HTML structure is invalid. Inside your `<thead>`, you wrote `<tr>Students</tr>`. Text cannot be a direct child of a table row; it must be wrapped in a `<th>` or `<td>` tag.  Browsers will try to auto-correct this, but relying on browser error-correction is a bad practice.

Second, your table is empty on page load. You wrote a `displayStudents()` function, but you never call it globally. The user stares at a blank table until they click the sort button.

Third, when the user *does* click the sort button, you run into the duplication bug. Your `displayStudents()` function appends new `<tr>` elements to the `tbody`, but you never clear the existing rows. If you click sort three times, the four students duplicate into twelve. You must add `tbody.innerHTML = ""` at the top of your display function to wipe the old data before rendering the new sorted data.

Fourth, your search functionality is fundamentally broken. When the user types in the input box, your loop checks for matches, but instead of redrawing the table with the filtered results, you simply set `msg.textContent = e.target.value`. Your app detects the match but does nothing except echo the user's keystrokes back to them on the screen. You need to create a new array of filtered students and pass that to your display function.

**Currency Converter (Web)**
Your logic for fetching and calculating the rates works, but you have a significant type-confusion error in your `selection` function.

Look at these two lines:

```javascript
let option = document.createElement('option');
option = response.conversion_rates;

```

You spend memory creating a physical HTML DOM element, and then on the very next line, you overwrite that variable with a JSON object from your API response. This shows a misunderstanding of data types. You never actually use the created DOM element. You should just declare `let rates = response.conversion_rates;` and loop through that directly.

**Weather Analysis Engine (Java)**
Starting with the absolute basics: your filename and class name are `analyzerDemo`. In Java, class names must strictly follow PascalCase convention, starting with a capital letter (`AnalyzerDemo`).

More importantly, your code is just a basic file reader. It successfully reads the CSV and prints the text to the console, but it accomplishes none of the backend logic required by the prompt.

You need to implement the data validation: skipping lines with "MISSING" or negative humidity. You need to implement exception handling: using `try-catch` blocks to catch `NumberFormatException` for text like "Thirty". Finally, you must parse those valid strings into a custom `WeatherRecord` object to calculate the analytics (Hottest Day, Average Temp).

**Next Steps:**
Fix your HTML table syntax and add the missing DOM-clearing logic to your dashboard's sort function. Rewrite your search function so it actually filters the UI, not just echoes text. Finally, rename your Java file properly and start building out the required data validation and object mapping.