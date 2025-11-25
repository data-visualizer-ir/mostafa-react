import * as d3 from "d3"
 

//
export default function HealthLinechartLollipop({
    element,
    data, 
    thewidth=540,
    theheight=140

}) {
  

    var color = "#000"
        

    // set the dimensions and margins of the graph
    const margin = {top: 10, right: 0, bottom: 30, left: 70}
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
    

    // --------------------------------------------
    // Mostafa (edited by Amin)
    // -------------------------------------------- 


  var xDomain = data.map(d => d['month'])

  // مقیاس X (خطی برای دسته‌بندی)
  const x = d3.scaleBand()
    .domain(xDomain)
    .range([0, width])


    // Add Y axis
    var extent = d3.extent(data.map(d => parseFloat(d['value'])))
    var ydomain = d3.nice(...extent, height/50) 

  // مقیاس Y (خطی برای مقدار)
  const y = d3.scaleLinear()
    .domain(ydomain)
    .range([height, 0]);


  // dashed X Axis
  svg.append("line")
    .attr("x1", x(xDomain[0]))
    .attr("y1", y(extent[0]))
    .attr("x2", x(xDomain[xDomain.length-1]))
    .attr("y2", y(extent[0]))
    .attr("stroke", "gray")
    .attr("stroke-dasharray", "5,5");

    // 
    // svg.append("g")
    // .attr("transform", `translate(0,${y(extent[0])})`)
    // .call(d3.axisBottom(x)
    //   .tickSize(0) // hide ticks
    //   )
    // .selectAll("text")
    //   .attr("font-size", "12px")
    //   .attr("fill", "#333")
    //   .attr("y", 30); // added by shervin
 

  svg.select(".domain").remove();
  svg.select(".domain").remove();


  // نمایش درصدها زیر محور X
  svg.selectAll(".percent-label")
    .data(data)
    .enter().append("text")
      .attr("x", d => x(d['month']) )
      .attr("y", y(extent[0]) + 20) 
      .attr("text-anchor", "middle")
      .attr("font-size", "12px")
      .attr("fill", "#00AA00")
      .text(d => d['percent']);


      // نمایش درصدها زیر محور X
      svg.selectAll(".percent-label1")
        .data(data)
        .enter().append("text")
          .attr("x", d => x(d['month']))
          .attr("y", y(extent[0]) + 35) 
          .attr("text-anchor", "middle")
          .attr("font-size", "12px")
        //   .attr("fill", "#00AA00")
          .text(d => d['month'] + " 2025");






  // ترسیم خط اصلی (line)
  const line = d3.line()
    .x(d => x(d['month']) )
    .y(d => y(d['value']))
    .curve(d3.curveMonotoneX);

  svg.append("path")
    .datum(data)
    .attr("fill", "none")
    .attr("stroke", "black")
    .attr("stroke-width", 2)
    .attr("d", line);



  // ترسیم خطوط عمودی (lollipop stems)
  svg.selectAll(".stem")
    .data(data)
    .enter().append("line")
      .attr("class", "stem")
      .attr("x1", d => x(d['month']) )
      .attr("x2", d => x(d['month']) )
      .attr("y1", d => y(d['value']))
      .attr("y2", y(extent[0]))
      .attr("stroke", "#008080") // teal
      .attr("stroke-width", 2);


  // dots (previous year)
  svg
  .append("g")
  .selectAll(".dot")
    .data(data)
    .enter().append("circle")
      .attr("cx", d => x(d['month']) )
      .attr("cy", d => y(extent[0]))
      .attr("r", 4)
      .attr("fill", "gray") 

  // dots (lollipop tips)
  svg.selectAll(".dot")
    .data(data)
    .enter().append("circle")
      .attr("class", "dot")
      .attr("cx", d => x(d['month']) )
      .attr("cy", d => y(d['value']))
      .attr("r", 4)
      .attr("fill", "black")

  // نمایش مقادیر بالای نقاط
  svg.selectAll(".value-label")
    .data(data)
    .enter().append("text")
      .attr("class", "value-label")
      .attr("x", d => x(d['month']) )
      .attr("y", d => y(d['value']) - 10)
      .attr("text-anchor", "middle")
      .attr("font-size", "12px")
      .attr("fill", "black")
      .text(d => d['value'].toFixed(2));



}