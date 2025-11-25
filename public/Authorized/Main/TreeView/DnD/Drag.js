 
function DragStart(event) {  

    // element
    var element = event.currentTarget
    // 
    // element.find('i').css({"opacity":"0%"})

    // setData
    var data = {
        order: element.dataset.order,
        list: element.closest('[data-list]').getAttribute('data-list')
    }; 

    event.dataTransfer.setData("data", JSON.stringify(data));  

}

// 
function DragEnter(event){ 

    var currentSpace = event.currentTarget;

    // dragged item 
    var data = JSON.parse(event.dataTransfer.getData('data'))
    var primaryList = data.list
    
    //
    var currentList = currentSpace.closest('[data-list]').getAttribute('data-list')

    //
    if (currentList == primaryList) {
        $(currentSpace).css({"background-color": "skyblue"})
    } 
    
}

//
function DragLeave(event){
        
    var currentSpace = event.currentTarget;

    // dragged item 
    var data = JSON.parse(event.dataTransfer.getData('data'))
    var primaryList = data.list
    
    //
    var currentList = currentSpace.closest('[data-list]').getAttribute('data-list')

    //
    if (currentList == primaryList) {
        $(currentSpace).css({"background-color": "transparent"});
    }

}

//
function DragOver(event) {
    event.preventDefault()
}