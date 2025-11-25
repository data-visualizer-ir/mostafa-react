

function Drop(event) { 

    // in case using jquery because of $('.DropSpace')
    var currentSpace = event.currentTarget 

    // find primary element
    var data = JSON.parse(event.dataTransfer.getData("data")); 
    var primaryOrder = data.order;
    var primaryList = data.list;

    // find data-list of mother of this dropable space 
    var currentList = currentSpace.closest('[data-list]').getAttribute('data-list');

    // avoid a article to be able to drop between another folder articles!
    if (primaryList == currentList) {

        // change the color like onDragLeave
        $(currentSpace).css({"background-color": "transparent"});

        // relocate elements
        droping(currentSpace, primaryOrder, primaryList);

    } 

}

// droping
function droping(currentSpace, primaryOrder, primaryList) {
        
    // find .item
    var query = `[data-list="${primaryList}"] > .item > [data-order="${primaryOrder}"]`;
    var primary = $(query).parent();
    var space = primary.prev()   
    
    var currentOrder = currentSpace.dataset.order;

    if (primaryOrder == currentOrder) {
        return console.log('same');
    }
    
    // remove .item and .DropSpace
    space.remove();
    primary.remove(); 

    // relocate elements
    $(currentSpace).before(space);
    $(currentSpace).before(primary);
     
    // appear submit buttons 
    // add click event 
    var list = primary.parent()

    // Appear buttons
    $(list).children(`div.submitButtons`).css({
        "display": "flex"
    });


}
 

// Submit
function Submit(event) {

    var submitBtn = event.target;
    var list = $(submitBtn).parent().parent(); 
 
    // get collection
    var collection = list.attr('data-collection');

    // get new order 
    var items = list.children('.item'); 
    var newOrder = [];

    for (i = 0; i < items.length; i++) { 
        newOrder.push({
            id: $(items[i]).attr('data-id'),
            order: i+1
        }) 
    } 

 
    // send to order API
    var data = {
        collection,
        newOrder
    }
    
    // var host = location.hostname
    // var protocol = location.protocol

    $.ajax({
        url: `/api/order`,
        method: 'post',
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(data)
    }).done(res => {
        
        console.log(res);
        // hide() div mother of two buttons
        $(submitBtn).parent().hide(300);

    }).fail(err => {
        console.log(err);
    }); 

}

// Discard
function Discard(event) {
 
    //
    var currentButton = event.target  
    var list = $(currentButton).parent().parent(); 

    // .item tags
    var itemChildren = list.children('.item'); 

    // .DropSpace tags
    var dropChildren = list.children('.DropSpace');
    
    // last .DropSpace tag has `data-order="last"` 
    // "last" is not a number and cannot be sorted 
    dropChildren.splice(-1) 


    // last .DropSpace tag and .submitButtons tag
    var AllChildren = list.children(); 
    var lastDrop_submitBTNs = AllChildren.slice(-2); 

    //
    itemChildren.sort((item1, item2) => {
        let order1 = $(item1).children('[data-order]').attr('data-order');
        let order2 = $(item2).children('[data-order]').attr('data-order');
        return order1 > order2;
    });

    //
    dropChildren.sort((item1, item2) => {
        let order1 = $(item1).attr('data-order');
        let order2 = $(item2).attr('data-order');
        return order1 > order2;
    });

    //  combine all tags one by one
    var combined = []
    for(i=0; i < itemChildren.length; i++){ 
        combined.push(dropChildren[i]);  
        combined.push(itemChildren[i]);
    }
    
    // adding last .DropSpace and .submitButtons
    combined.push(lastDrop_submitBTNs[0])
    combined.push(lastDrop_submitBTNs[1])

    //  
    list.html('')
    list.append(combined);

    // hide() div mother of two buttons
    $(currentButton).parent().hide(300);

}