import setTooltip from "./setTooltip"
import * as d3 from "d3"
 

//
export default function HealthLineDot({
    element,
    data, 
    thewidth=540,
    theheight=140

}) {
  

    var color = "#000"
        

    // set the dimensions and margins of the graph
    const margin = {top: 10, right: 0, bottom: 30, left: 0}
    var width = thewidth - margin.left - margin.right
    var height = theheight - margin.top - margin.bottom
    
    
    // append the svg object to the body of the page
    d3.select(element).html("")

    var svg1 = d3.select(element)
    .append("svg")
    .style("overflow", "visible")
    .attr("width", width + margin.left + margin.right)
    .attr("height", height + margin.top + margin.bottom)

    var svg = svg1.append("g")
    .attr("transform", `translate(${margin.left},${margin.top})`);
    
  
    // X axis
    const x = d3.scaleBand()
    .domain(data.map(d => d['month']))
    .range([0, width])
    .padding(.9)
  
    // 
    var xAxis = svg.append("g")
    .attr("transform", "translate(0," + (height+20) + ")")
    .call(d3.axisBottom(x))

    // حذف پیشفرض محور افقی
    xAxis.call(g => g.select(".domain").remove())
    

    // نوشته های زیر تیک های محور
    xAxis.call(g => {
        return g.selectAll(".tick text")
        // .attr("transform", "translate(-15,5)")
        .style("font-size", "9px")
        .html(d => d+" 2025")
        // .style("color", "lightgray")
    }) 

    // 
    xAxis.call(g => g.selectAll(".tick line").remove()) 
    
    
    // Add Y axis
    var extent = d3.extent([...data.map(d => d['value']), ...data.map(d => d['value1'])])

    var ydomain = d3.nice(...extent) 

    const y = d3.scaleLinear()
    .domain(ydomain)
    .range([ height, 0 ])
    


    // نوشته های تیک های محور عمودی
    xAxis.call(g => g.selectAll(".tick text").style("font-size", "9px")) 



    // Add the gray line
    svg.append("path")
    .datum(data)
    .attr("fill", "none")
    .attr("stroke", "#aaa")
    .style("stroke-dasharray","5,5")
    // .attr("stroke-width", 2.5)
    .attr("d", d3.line().x(d => x(d['month'])).y(d => y(d['value1'])))
  
    // Add the gray points
    svg.append("g")
    .selectAll("dot")
    .data(data)
    .join("circle")
    .attr("cx", d => x(d['month']))
    .attr("cy", d => y(d['value1']))
    .attr("r", 3)
    .attr("fill", "#aaa")
    .attr("stroke", "#aaa")


    // Add the line
    svg.append("path")
    .datum(data)
    .attr("fill", "none")
    .attr("stroke", "#000")
    .attr("stroke-width", 2.5)
    .attr("d", d3.line().x(d => x(d['month'])).y(d => y(d['value'])))
  
    // Add the points
    svg.append("g")
    .selectAll("dot")
    .data(data)
    .join("circle")
    .attr("cx", d => x(d['month']))
    .attr("cy", d => y(d['value']))
    .attr("r", 3)
    .attr("fill", "#000")
    .attr("stroke", "#000")




    //
    setTooltip({svg1, data, x, y})


}