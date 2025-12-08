import * as d3 from "d3"



// 
export default function HealthARBar1({
    element,
    data,
    thewidth,
    theheight
}){


        
    // set the dimensions and margins of the graph
    const margin = {top: 0, right: 0, bottom: 0, left: 90},
    width = (thewidth || 160) - margin.left - margin.right,
    height = (theheight || 120) - margin.top - margin.bottom;

    // append the svg object to the body of the page
    d3.select(element).html("")
 
    //
    const svg = d3.select(element)
    .append("svg")
    .attr("width", width + margin.left + margin.right)
    .attr("height", height + margin.top + margin.bottom)
    .append("g")
    .attr("transform", `translate(${margin.left}, ${margin.top})`);

    
        //
        var extendx = d3.nice(...d3.extent(data, d => parseFloat(d['value'])), width/80)


        // Add X axis
        const x = d3.scaleLinear()
        .domain(extendx)
        .range([ 0, width]);

        // Y axis
        const y = d3.scaleBand()
        .range([ 0, height ])
        .domain(data.map(d => d['title']))
        .padding(.2);

        //
        var leftaxis = svg.append("g")
        .call(d3.axisLeft(y))

        //
        leftaxis.select("path").style("display", "none")
        leftaxis.selectAll("g.tick line").style("display", "none")

        // 
        leftaxis
        .selectAll("g.tick text")
        .style("font-weight", "bold")
        .style("font-size", 8)
        .style("fill", "gray")
        
        //Bars
        svg.selectAll("myRect")
        .data(data)
        .join("rect")
        .attr("x", x(extendx[0]) )
        .attr("y", d => y(d['title']))
        .attr("width", d => x(d['value']))
        .attr("height", y.bandwidth())
        .attr("fill", (d, i) => d['color'])

        // tooltip
        svg.selectAll("tooltip")
        .data(data)
        .join("text")
        .style("font-weight", "bold")
        .style("font-size", 8)
        .attr("x", d => x(d['value']) + 2 )
        .attr("y", d => y(d['title'])+ y.bandwidth()*2/3) 
        .attr("fill", "gray")
        .html(d => setKilo(d['value']))



}


    //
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
  