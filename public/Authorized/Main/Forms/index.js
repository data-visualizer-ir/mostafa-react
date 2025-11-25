
import {grand} from "./onChange/grand";
import {grandmama} from "./onChange/grandmama";
import {SubmitForm} from "./onSubmit/SubmitForm";  
import {deleteCollection} from "./onClick/deleteCollection";  



// When page loads, this ajax get AllData from Api.
$.ajax({
  url: `/api/read`,
  method: 'GET'
}).done(data => { 

    // adding event 'onChange' for <select id="grand"> tag
    grand(data)

    // adding event 'onChange' for <select id="grandmama"> tag 
    grandmama(data) 

}).fail(err => console.log(err));



//---------------------------
//          submit event 
//---------------------------
$('#EditForm').on('submit', SubmitForm);
$('#AddForm').on('submit', SubmitForm);


//---------------------------
//         Delete btn
//---------------------------
$('#delete').on('click', deleteCollection);

