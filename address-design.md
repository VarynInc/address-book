# Address book

A web browser application to manage all your contacts in a simple modern UI built as a JavaScript browser application using modern JavaScript and ESM.

Application is displayed consuming 100% browser client area without the browser chrome, designed to look and feel like a native app.

## Core technology

- Browser application targeting modern recent browsers.
- Built with modern JavaScript and ESM.
- Use only Vite and only pure JavaScript, do not use any framework.
- Responsive design, app should render well on desktop, tablet, and mobile devices.
- Address data is stored in local storage as a JSON object using the schema description in the file [address-book-schema.json](./address-book-schema.json). User settings are persisted in local storage as a separate object from the address data.
- Support for add to home screen: adds a manifest file and other resources required to support standalone launch mode.
- Ability to work offline without an Internet connection by using service workers and caching required resources locally.

## Main display

The main display shows the list of contacts in one of two possible views:

- Tree view, left column is each alpha a-z. Expanding an alpha entry displays a table of addresses sorted by that alpha. Each entry one per line dislays address.category as an icon, address.name.photo, address.name.first, address.name.last, and a cell justified right with an edit button.
- Card view, displays each address entry in a card view with top row address.category as an icon, address.name.photo, address.name.first, address.name.last; business or home address; address[i].contacts.type as a drop-list and address string or the drop-list current selection.

When a person card or person row is clicked then show a display contact screen that displays all of the contact information available for that entry using the same layout as the address edit form.

Other UI controls

- View - button to toggle between tree view and card view.
- Alpha bar - a strip of small buttons for each alpha character, A-Z and asteriks for any other character, that when clicked filters the current view to show all address book entries by the indicated alpha character.
- Search - search the list for a given string. The search button when clicked prompts the user for a search string entered with the keyboard. The search operates a case-insensitive search against any data in the address data file and displays a list view of all address entries that match that search string.

Navigation buttons appear in a navigation tray at the bottom of the view:

- New - create a new address entry.
- Edit - edit the selected address entry.
- Delete - delete the selected address entry.
- Settings - show the application settings screen.

## Screens

The following screens can be navigated from the main screen.

### New and edit address screen

Display an address entry form. With New, a blank form. With Edit, the form is populated with the data from the indicated address entry. Save and Cancel buttons.

Anytime a contact is updated the dateLastUpdated timestamp in the JSON file tracks when the last change was made to contacts data. This value is reported on the Settings screen using the local date and time format.

### Display contact screen

Click a person card or row, or focus it and press Enter or Space, to view the contact without editing. The screen uses the edit form's person, contact methods, and address sections, and displays all saved contact methods, notes, and additional information. Back to contacts (or Escape) returns to the current list and filters; Edit contact opens the populated edit form. Embedded edit buttons, map pins, contact links, and contact-method dropdowns retain their own actions.

### Settings screen

Settings include the following UI controls:

- Default view: A Combo-box with two choices, Card view or List view, the setting is used as the default view when the app opens.
- Alpha bar placement: Combo-box with 4 options
  - Right (default): alpha bar is placed vertically pinned to the right-side of the client window.
  - Left: alpha bar is placed vertically pinned to the left-side of the client window.
  - Top: alpha bar is placed horizontally pinned to the top of the client window.
  - Bottom: alpha bar is placed horizontally pinned to the bottom of the client window but above the navigation tray.
- Sort: combo-box that indicates which address field is used to sort the alpha entries (choices are first name, last name, company)

- Import: button that opens the import screen
- Export: button that opens the export screen

Add to the Settings screen a new Identify Duplicates section. Identify duplicates: find duplicate address book entries based on last name and telephone number or email address. When clicked, present a new screen that displays all address book entries that may be duplicates based on the last name matching another address book entry and one of the telephone number or email address also match the same address book entry. The duplicate entries can be merged or deleted. Merge means the user selects one entry to keep and then combine all non-empty properties into the users selected entry and delete the unselected entries. Delete means the user selects one entry to keep and the other matching entries are deleted.

The following scenarios are checked to identify a duplicate contact:
- last names are equal and either a telephone number or an email address are equal. If last name is empty then compare first name. If last name and first name are empty then compare company name.
- first name and last name are both equal, and ignore telephone, email, and company name.
- when comparing first name, last name, company name, and email address perform a case-insensitive compare.
- when comparing telephone numbers, ignore all non-numeric characters (remove "+()-. "), and if the number begins with either "+1" or "1" then ignore that.

Persist the users settings. Save the user settings in a localstorage JSON object and restore the user settings when the app launches.

## Import / export

When the user clicks the Import button a dialog is presented to ask the user how to import the address book data.
- Replace address book: removes all existng contacts and then import new contacts.
- Add to address book: keep current contacts and add imported ones. For this option there is an additional radio button with 3 mutually exclusive options:
  - import and merge: when importing a file, try to match each contact based on phone number or email address. If the imported contact matches an existing contact then only replace a field in the existing contact if it is empty and the imported contact field is not empty. Any contact in the imported data that does not match an existing contact is imported as a new contact.
  - import and replace: when importing a file, try to match each contact based on phone number or email address. If the imported contact matches an existing contact then the imported data replaces the entire existing contact. Any contact in the imported data that does not match an existing contact is imported as a new contact.
  - import and match: when importing a file, try to match each contact based on phone number or email address. If the imported contact matches an existing contact then only replace a field in the existing contact if it is empty and the imported contact field is not empty. Any contact in the imported data that does not match an existing contact is ignored.

Import then prompts the user for a file to import. The file type will be used to determine the data type of the file data:

- import CSV
- import VCF
- import JSON
- import YAML

Export prompts the user for a file name. The file type will determined the file format of the exported data:

- export CSV
- export JSON

Export tracks the dateLastExport timestamp set on the JSON object anytime the contact data is exported. This value is reported on the Settings screen using the local date and time format.

### Import CSV

First Name,Middle Name,Last Name,Title,Suffix,Nickname,Given Yomi,Surname Yomi,E-mail Address,E-mail 2 Address,E-mail 3 Address,Home Phone,Home Phone 2,Business Phone,Business Phone 2,Mobile Phone,Car Phone,Other Phone,Primary Phone,Pager,Business Fax,Home Fax,Other Fax,Company Main Phone,Callback,Radio Phone,Telex,TTY/TDD Phone,IMAddress,Job Title,Department,Company,Office Location,Manager's Name,Assistant's Name,Assistant's Phone,Company Yomi,Business Street,Business City,Business State,Business Postal Code,Business Country/Region,Home Street,Home City,Home State,Home Postal Code,Home Country/Region,Other Street,Other City,Other State,Other Postal Code,Other Country/Region,Personal Web Page,Spouse,Schools,Hobby,Location,Web Page,Birthday,Anniversary,Notes

### Import VCF

BEGIN:VCARD
VERSION:4.0
FN:Jane Doe
N:Doe;Jane;;;Ms.
TEL;TYPE=cell;VALUE=uri:tel:+1-555-0199
EMAIL;TYPE=work:jane.doe@example.com
ORG:Example Corp;Engineering
TITLE:Senior Developer
ADR;TYPE=work:;;123 Main St;Anytown;CA;90210;USA
END:VCARD

See https://www.ietf.org/archive/id/draft-ietf-vcarddav-vcardrev-02.html

## to do

- import is not working properly:
  - when importing from CSV or VCF it is not picking up phone numbers or email addresses
  - import match does not work it is creating duplicate contacts.
- add a hash to the JSON header that is a SHA-256 hash of the address array data.
- after a build is complete create or overwrite the file `./dist/build-info.json` file. This JSON file includes the packageName, version, the date of the build, and the git commit. Example:
`{"packageName":"address-book","version":"1.0.0","publish_date":"2026-11-15T17:51:20.009Z","commit":"6fc2255"}`
- how to keep copies on different devices in sync? load and sync contacts with JSON file from URL, but the JSON file must be protected and encrypted so that only the owner can see the data.
