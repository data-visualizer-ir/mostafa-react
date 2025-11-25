
// grandmama function
export function grandmama(data) {

    // onchange
    $('#grandmama').on('change', function(e) {
      e.preventDefault()
      var id = this.value
   
      if ( $(this).attr('name') == 'Category') {
        // for Folder grandmama is category
  
        
        // 1
        var the_cat = data.find(cat => cat.id == id); 


        // 2
        var content = ''
        the_cat.courses.forEach(course => content += `<option value="${course.id}">${course.title}</option>`); 
        

        // 3
        $('#mother').html(content);

  
      } else {
        // for Article grandmama is course
  
        // 1
        var the_cat = data.find(cat => {
          return cat.id == $('#grand').val()
        }); 

        var the_cou = the_cat.courses.find(cou => {
          return cou.id == id
        })
        
        
        // 2
        var content = ''
        the_cou.folders.forEach(fold => {
          content += `<option value="${fold.id}">${fold.title}</option>`
        });


        // 3
        $('#mother').html(content)
  
  
      }
      
    })
}
 
