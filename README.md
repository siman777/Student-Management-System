# Student Portal

A student management dashboard built with HTML, CSS, and vanilla JavaScript. It displays student records in a table with avatars, live search, and sorting controls.

## Features

- **Search** by first name, last name, or email. Search ignores case and updates the table as you type or when you click **Search**. Clear the input to show all students again.
- **Sort by name** from A to Z or Z to A using the student's full name.
- **Sort by marks or class** in ascending order.
- **Show passing students** using the **Sort by Passing** button.
- **View students by gender** using **Sort by Gender**, which shows a Male Students table followed by a Female Students table.
- **View student details** including ID, name, gender, class, marks, passing status, and email. Each student's avatar appears next to their name.

## Run locally

1. Keep the project's HTML file, `style.css`, and `script.js` in the same folder.
2. Open the HTML file in a browser.
3. Use the search field or the buttons above the table to explore the records.

The project requires no installation or build step. An internet connection is needed to load the remote avatar images.

## Project files

| File | Purpose |
| --- | --- |
| HTML file | Defines the search bar, buttons, and student tables. |
| `style.css` | Styles the layout, table borders, and avatars. |
| `script.js` | Stores the student data and handles rendering, search, and sorting. |
