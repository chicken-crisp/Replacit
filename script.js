const userInput = document.getElementById("user-input");

const showOutput = document.getElementById("user-output");

const changeBtn = document.getElementById("changeIPA");
//functions
function changeLowerCase(inputs){
    const text = String(inputs).toLowerCase();
    return text;
}

function checkInvalid(words){
    return /^[a-zA-Z]+$/.test(words);
}
//functions end :)


changeBtn.addEventListener("click", async() => {

    //call data from db
 const res = await fetch(`/search?word=${LowWords}`);
 const data = await res.json();

if (!data.found) {
        showOutput.value = "Word not found in DB";
        return;
    }

    showOutput.value = data.arpabet;

    //db end
    // use functions

    if(checkInvalid(LowWords) === false){
        showOutput.value = 'You can only use English words...'
        return ;
    }
    if(changeLowerCase(userInput.value) === ""){
        showOutput.value = 'There are nothing words :('
        return ;
    }
})

const ipa = convertArpabetToIPA(data.arpabet);
showOutput.value = ipa;

//User input some words at input holder.
//We read words user inputted.
//We double check those words is valid or not.
//We search to check it in DB.
//If it exist in DB, responce the number that it is IPA.
//If it responced from DB, show it at output holder.
//end :)

//things you do next ... 2. SQLite にインポートする Node.js スクリプト（完全版）
