import * as d3 from "d3"


export default function HealthAR({
    element,
    data,
    thewidth,
    theheight
}) {
    

    
    // 
    var margin = {top: 20, right: 0, bottom: 20, left: 20}
    var width = (thewidth || 540) - margin.left - margin.right
    var height = (theheight || 150) - margin.top - margin.bottom

    var colors = {
        max: "#b6d7a8", 
        min: "#e06666", 
        normal: "#aaa" 
    }

    
    // append the svg object to the body of the page
    d3.select(element).html("")

    const svg1 = d3.select(element)
    .append("svg")
    .attr("width", width + margin.left + margin.right)
    .attr("height", height + margin.top + margin.bottom)

    const svg = svg1.append("g")
    .attr("transform", `translate(${margin.left},${margin.top})`);
    
  
    // X axis
    const x = d3.scaleBand()
    .domain(data.map(d => d['month']))
    .range([0, width])
    .padding(.3)
  
    // 
    var xAxis = svg.append("g")
    .attr("transform", "translate(0," + height + ")")
    .call(d3.axisBottom(x))

    // حذف پیشفرض محور افقی
    xAxis.call(g => g.select(".domain").remove())
    
    // Add Y axis 
    var extent = d3.extent(data.map(d => d['value']))
    var ydomain = d3.nice(...extent, height/50) 

    //
    const y = d3.scaleLinear()
    .domain(ydomain)
    .range([ height, 0 ])
    
    // 
    xAxis.call(g => g.selectAll(".tick text")
    .attr("fill", "gray")
    .style("font-size", "9px")
    .attr("text-anchor", "end")
    .attr("transform", `translate(0, 0)`))  

    //
    xAxis.call(g => g.selectAll(".tick line").attr("opacity", 0)) 

    // operations Bars
    svg.append("g")
    .attr("class", "g1")
    .selectAll("mybar")
    .data(data)
    .join("line")
    .attr("x1", d => x(d['month']))
    .attr("x2", d => x(d['month']))
    .attr("y1", y(ydomain[0]) )
    .attr("y2", d => y(d['value']))
    .attr("stroke-width", x.bandwidth())
    .attr("stroke", d => d['value'] == extent[0] ? colors['min'] : d['value'] == extent[1] ? colors['max'] : colors['normal'])
  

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

    
    //
    svg.append("g")
    .attr("class", "g6")
    .selectAll("mybar")
    .data(data) 
    .join("text")
    .attr("text-anchor", "middle")
    .style("font-weight", "bold")
    .style("fill", "gray")
    .style("font-size", 10)
    .attr("transform", d => `translate(${x(d['month'])}, ${y(d['value'])-5})`)
    .html(d => setKilo(d["value"])  )




}