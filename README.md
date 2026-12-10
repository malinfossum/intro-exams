# Intro-exams

My exam submissions at Fagskolen GET Academy, Intro programme, autumn 2026. One folder per module and one subfolder per solution. Each module is added here once it has been graded.

Every solution folder is exactly what I handed in: the code plus the written part as a PDF in Norwegian (`oppgave-2.pdf` in Emne 1, `tekstbesvarelse.pdf` in Emne 2). The exam papers themselves are not in this repository.

## Contents

| Module | Solution | Topic | Result | Live |
|--------|----------|-------|--------|------|
| Emne 1 | [`rotation-cipher`](Emne%201/rotation-cipher) | JavaScript: rotation cipher for the 29-letter Norwegian alphabet, QUnit tests, MVC split (`logic.js`, `view.js`, `controller.js`) | Passed | [App](https://malinfossum.github.io/intro-exams/Emne%201/rotation-cipher/) · [Tests](https://malinfossum.github.io/intro-exams/Emne%201/rotation-cipher/unitTests.html) |
| Emne 2 | [`kino`](Emne%202/kino) | Agile: cinema seat reservation in vanilla JavaScript MVC (`model.js`, `view.js`, `controller.js`) with QUnit tests, plus written answers on user stories, Definition of Done, standups, retrospectives and the data model | Passed | [App](https://malinfossum.github.io/intro-exams/Emne%202/kino/) · [Tests](https://malinfossum.github.io/intro-exams/Emne%202/kino/unitTests.html) |
| Emne 3 | Not yet | C# / .NET | | |

## Running a solution

The web solutions run live on GitHub Pages (see the Live column). To run one locally there is no build step: open `index.html` in a browser to use the app, and `unitTests.html` to run the QUnit tests (QUnit loads from a CDN, so the tests need a network connection).
