

//
export function deleteCollection(e) {
    e.preventDefault();
  
    //
    var link = $(this).attr('href')
    
    //
    $.ajax({
      url: link,
      method: 'DELETE'
    })
    .done(res => {

      console.log(res);
      $('p.h1').after(`<h3 class="text-blue"> ${res}</h3>`);
  
      setTimeout(()=>{
        location.href = `/authorized/main/treeview`
      }, 1000);
  
    })
    .fail(err => {

      console.log(err.responseText);
      $('p.h1').after(`<h3 class="text-blue"> ${err.responseText}</h3>`);

    });
  
}
 