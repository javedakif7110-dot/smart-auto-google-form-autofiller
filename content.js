window.addEventListener("load", function () {

    setTimeout(() => {

        // TEXT FIELDS
        let textFields = document.querySelectorAll("input.whsOnd");

        if (textFields.length >= 3) {
            fillText(textFields[0], "AKIF JAVED");          // Name
            fillText(textFields[1], "2104251040059");   // Reg No
            fillText(textFields[2], "akifjaved17"); // Coding ID
        }

        // RADIO BUTTONS
        selectRadio("male");
selectRadio("day scholar");
selectRadio("CSE-O");         // Section

    }, 2000);

});

function fillText(field, value) {
    if (!field.value) {
        field.value = value;
        field.dispatchEvent(new InputEvent("input", { bubbles: true }));
    }
}

function selectRadio(labelText) {

    let radios = document.querySelectorAll('[role="radio"]');

    radios.forEach(radio => {

        let value = radio.getAttribute("aria-label");

        if (value && value.toLowerCase() === labelText.toLowerCase()) {
            radio.click();
        }

    });

}



