
// grand function 
export function grand(data) { 
    // onchange
    $('#grand').on('change', function(e) {
      e.preventDefault();
      
      // grand is always category
  
      // 1 
      var id = $(this).val()
      var the_cat = data.find(cat => {
        return cat.id == id
      }); 

      // 2
      var content = ''
      the_cat.courses.forEach(cou => {
        content += `<option value="${cou.id}">${cou.title}</option>`
      }) 
      
      // update course options
      $('#grandmama').html(content)
  
      // 3 
      var content1 = '' 
      the_cat.courses[0].folders.forEach(fold => {
        content1 += `<option value="${fold.id}">${fold.title}</option>`
      }) 
      
      // update folder options
      $('#mother').html(content1)
  
    })
};
  

 