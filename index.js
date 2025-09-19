// edge://extensions/
let myLeads = [];
const inputEl = document.querySelector("#input-el");
const inputButton = document.querySelector("#input-btn");
const ulEl = document.querySelector("#ul-el");
const delEl = document.querySelector("#delete-btn");
const leadsFromLocatStorage = JSON.parse(localStorage.getItem("myLeads"));
const tabBtn = document.querySelector("#tab-btn");
if (leadsFromLocatStorage) {
  myLeads = leadsFromLocatStorage;
  renderLeads(myLeads);
}

tabBtn.addEventListener("click", function () {
  chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
    myLeads.push(tabs[0].url);
    localStorage.setItem("myLeads", JSON.stringify(myLeads));
    renderLeads(myLeads);
  });
});
function renderLeads(leads) {
  let listItems = "";
  for (let i = 0; i < leads.length; i++) {
    listItems += `<li> 
                        <a href='${leads[i]}' target='_blank'>
                          ${leads[i]}
                         </a>
                   </li>`;
  }
  ulEl.innerHTML = listItems;
}

delEl.addEventListener("dblclick", function () {
  localStorage.clear();
  myLeads = [];
  renderLeads(myLeads);
});

inputButton.addEventListener("click", function () {
  if (inputEl.value.trim() === "") return;
  myLeads.push(inputEl.value);
  console.log(myLeads);
  inputEl.value = "";

  localStorage.setItem("myLeads", JSON.stringify(myLeads));

  renderLeads(myLeads);
  console.log(localStorage.getItem("myLeads"));
});

// let myLeads = ` ["https://chatgpt.com/"]`;
// //1.Convert A String into array
// myLeads = JSON.parse(myLeads);
// //2.Push element into array
// myLeads.push("http//googolwe.com");
// //3.Convert into string again
// myLeads = JSON.stringify(myLeads);
// //Log to check
// console.log(typeof myLeads);
