

  //
  var quill = new Quill('#quill-wrapper', {
    modules: {
        toolbar: [
            [{ 'header': 1 }, { 'header': 2 }, 'code-block', 'bold', 'link'],               
            [{ 'list': 'ordered'}, { 'list': 'bullet' }],
            [{ 'color': [] }, /*{ 'background': [] }*/],     
            [{ 'align': [] }, { 'direction': 'rtl' }],
            ['video'],
        ]
    },
    theme: 'snow' 
  });
  

  