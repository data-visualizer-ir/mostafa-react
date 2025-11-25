

// negative and point supported
function setComma (number) {
    var isNegative = false
    if(number < 0) {
        number = Math.abs(number)
        isNegative = true
    }
    
    var z1 = number.toString().split(".")
    var z = [...z1[0]]
    
    var floor = Math.floor(z.length/3)
    var n = z.length/3 > floor ? floor : floor -1

    if(n==0) return number
    
    for (let i=1; i <= n; i++) {
        z.splice(z.length-i*3 , 0, ",")      
    }
    
    // if had point, add it 
    var final0 = !z1[1] ?  z : [...z] // تا دو رقم اعشار
    // var final0 = !z1[1] ?  z : [...z, ".", z1[1].slice(0,2)] // تا دو رقم اعشار
    var final = !isNegative ? final0 : ['-', ...final0]
    return(final.join(""))
} 


function setKilo(num){
      
    var isnega = num < 0
    if (isnega) { num = Math.abs(num) }

    var ischoosed = false;
    
    if(!ischoosed && num.toString().length <= 3) {
      var the = num;
      ischoosed = true
    }
    
    if(!ischoosed && num.toString().length <= 6) {
      ischoosed = true
      var the_ = num.toString().split("")
      the_.pop()
      the_.pop()
      the_.splice(the_.length-1,0,",")
      the_.push("K")
      var the = the_.join("");
    }
    
    if(!ischoosed && num.toString().length <= 9) {
      ischoosed = true
      var the_ = num.toString().split("")
      the_.pop();the_.pop();
      the_.pop();the_.pop();the_.pop(); 
      
      the_.splice(the_.length-1,0,",")
      the_.push("M")
      var the = the_.join("");
    }
    
    if(!ischoosed && num.toString().length <= 12) {
      ischoosed = true
      var the_ = num.toString().split("")
      the_.pop();the_.pop();
      the_.pop();the_.pop();the_.pop(); 
      the_.pop();the_.pop();the_.pop(); 
      
      the_.splice(the_.length-1,0,",")
      the_.push("B")
      var the = the_.join("");
    }

    if (isnega) {
      the = "-" + the
    }
    
    return the
    
  }


export default function setTooltip({svg1, data, x, y}) {

    
    // (1) gray line tooltip
    // ----------------------------------
    var tx2 = svg1  
    .append("g")
    .selectAll("thetexts")
    .data(data)
    .join("text")
    // .attr("text-anchor", "center")
    // .attr("alignment-baseline", "middle")
    .attr("transform", d => `translate(${x(d['month'])}, ${y(d['value1'])})`)

    // 
    tx2.html("text")
    .text(d => parseInt(((d['value']-d['value1'])/d['value1'])*1000)/10 + "%")
    .style("fill", d => d['value']-d['value1'] < 0 ? "red" : "green")
    .style("text-anchor", "end")
    .attr("font-family", "IRANSansWeb")
    .attr("font-size", 10)
    .attr("x", 0)
    .attr("y", 0);
 

    

    svg1
    .append("g")
    .selectAll("thetexts")
    .data(data)
    .join("rect")
    .attr("x", d => x(d['month'])-5)
    .attr("y", d => y(d['value'])+20)
    .attr("width", 40)
    .attr("height", 15)
    .attr("fill", "lightgray")
    .style("opacity", .5)


    // (2) black line tooltip
    // ------------------------------------
    var tx1 = svg1  
    .append("g")
    .selectAll("thetexts")
    .data(data)
    .join("text")
    // .attr("text-anchor", "center")
    // .attr("alignment-baseline", "middle")
    .attr("transform", d => `translate(${x(d['month'])}, ${y(d['value'])})`)


    // 
    tx1.html("text")
    .text(d => setKilo(d['value']))
    // .style("fill", "gray")
    .style("text-anchor", "start")
    .attr("font-family", "IRANSansWeb")
    .attr("font-size", 10)
    .attr("x", 0)
    .attr("y", 30);
 
    


}