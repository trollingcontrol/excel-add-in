Excel add-in that add a custom function, TESTVELIXO.FACTORIALROW.
The function accepts a single numeric value N and returns a row or a column of calculated factorials.
The returned data type is string
Key features:
* Task pane with a radio button allowing to choose between row and column modes. Toggling this setting recalculates function and turns row into column (or vice versa)
* The value of the setting is saved to a file
* Any individual value of N! is cached and only calculated once
* Supports values of N up to 500 without losing precision

AI tools such as Gemini were used during creation of this project. It helped to find information about initial project initialization/creation, Office API (saving data to a file and subsequent retrieving information from it, workbook recalculation), and manifest.xml structure. Questions were usually asked through Gemini itself (gemini.google.com) or through Google search. There were no deficiencies during that, answers were quite clear and detailed.