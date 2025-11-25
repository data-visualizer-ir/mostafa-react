

// SubmitForm
export function SubmitForm(e) {

  // prevent default submiting event in html
  e.preventDefault()
  
  // create object-array from each form field
  var data = $(this).serializeArray(); 

  var dataobj = {};

  data.forEach(item => {
    dataobj[item["name"]] = item["value"]
  });

  
  // only for article
  if (Object.keys(dataobj).length > 4) {
    var content = $(".ql-editor").html()
    dataobj["content"] = {content}
  }

 
  // Add or Edit Form?
  var x = 'add';  
  if ($(this).attr('id') == 'EditForm') x='edit';


  // send data to API via jquery Ajax
  $.ajax({
    url: `/api/${x}`,
    method: 'post',
    contentType: "application/json; charset=utf-8",
    data: JSON.stringify(dataobj)
  })
  .done((res) => {

    // probably error 500 returned
    // instead of response 200
    if(typeof res == "object"){ 
      $('p.h1').after(`<h3 class="text-blue"> ${res["responseText"]}</h3>`);
    } else {
      $('p.h1').after(`<h3 class="text-blue"> ${res}</h3>`);
    }


    setTimeout(()=>{
      location.href = `/authorized/main/treeview`
    }, 1000);
    

  }).fail(err => {
    $('p.h1').after(`<h3 class="text-blue"> ${err["responseText"]}</h3>`);
    console.log(err["responseText"]);
  });

  
}
 