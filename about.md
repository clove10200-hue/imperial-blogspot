This app is intended to emulate a holonet site run by the Galactic Empire, run by its Ministry of Information and publishing its own legitimate, entirely reasonable perspective on the ongoing conflict. 

App link: N/A for this project

In compliance with Ministry of Information directives, the following features were included:
1. In order to adequately propogate the ever-changing Imperial Truth, the site has an option for a user with write access on the Firebase to edit its title or body. This directly queries the Firestore and writes the new data to the document data there.
2. In order to remain in compliance with Ministry directives to be able to destroy subversive content, authorized users with write access are able to permanently delete articles from the Firestore database within the web app. As with the edit function, this uses native Firebase methods and directly queries the database.
3. In order to reamin in compliance with Ministry guidelines regarding data handling, the site's articles are fully paginated. Upon loading the first page of articles are automatically loaded; press the Next Page button to query the Firestore database for the next page. To return to the first page, press the First Page button.
4. Though it does not directly query the database, the ability to search the current page of articles for keywords was implemented, to assist Imperial Censors in their difficult, thankless work.


In compliance with Ministry of Information guidelines regarding the construction of holonet sites:
1. A background image depicting the construction of the Imperial government's largest mining platform, *not* a weapon, as as some subversives would claim
2. Imported a non-standard font from Google Fonts to better emulate the CRT-screen aesthetic of Star Wars holoscreens
3. A grid layout for the Nav elements
4. A title header
5. A flex element in the header
6. Transition effects for the nav elements that hold the article components
7. Images to represent the various ministries and organizations with a stake in the site

Credits:

Star Wars are trademarks of Disney and Lucasfilm LTD. 

*Declaration of a New Order* was written by Daniel Wallace and Pablo Hidalgo for the Star Wars Insider, Issue 84.