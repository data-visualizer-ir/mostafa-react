import { Component } from "react";



export default class VerticalNavigation extends Component{


    render(){


        var role = location.pathname.split("/")[2]
        return(
            <div className="position-absolute mt-2 white rounded">
                                
                <div className="p-2">
                    <a href={"/panel/"+role+"/healthset/create?id=5&dash=overview"}>
                        <img src="/healthdashicons/nav1.jpg" width={40} height={40} />
                    </a>
                </div>
                <div className="p-2" >
                    <a href={"/panel/"+role+"/healthset/create?id=5&dash=cto"}>
                        <img src="/healthdashicons/nav2.jpg" width={40} height={40} />
                    </a>
                </div>
                <div className="p-2" >
                    <a href={"/panel/"+role+"/healthset/create?id=5&dash=ratio"}>
                        <img src="/healthdashicons/nav3.jpg" width={40} height={40} />
                    </a>
                </div>
                <div className="p-2" >
                    <a href={"/panel/"+role+"/healthset/create?id=5&dash=profit"}>
                        <img src="/healthdashicons/nav3.jpg" width={40} height={40} />
                    </a>
                </div>
                <div className="p-2" >
                    <a href={"/panel/"+role+"/healthset/create?id=5&dash=profitly"}>
                        <img src="/healthdashicons/nav3.jpg" width={40} height={40} alt="jhgjhgjhg" />
                    </a>
                </div>
                <div className="p-2" >
                    <a href={"/panel/"+role+"/healthset/create?id=5&dash=is"}>
                        <img src="/healthdashicons/nav4.jpg" width={40} height={40} />
                    </a>
                </div>
                <div className="p-2" >
                    <a href={"/panel/"+role+"/healthset/create?id=5&dash=bs"}>
                        <img src="/healthdashicons/nav5.jpg" width={40} height={40} />
                    </a>
                </div>
                <div className="p-2" >
                    <a href={"/panel/"+role+"/healthset/create?id=5&dash=cf"}>
                        <img src="/healthdashicons/nav6.jpg" width={40} height={40} />
                    </a>
                </div>
                <div className="p-2" >
                    <a href={"/panel/"+role+"/healthset/create?id=5&dash=ar"}>
                        <img src="/healthdashicons/nav7.jpg" width={40} height={40} />
                    </a>
                </div>
                <div className="p-2" >
                    <a href={"/panel/"+role+"/healthset/create?id=5&dash=ap"}>
                        <img src="/healthdashicons/nav8.jpg" width={40} height={40} />
                    </a>
                </div>
                <div className="p-2" >
                    <a href={"/panel/"+role+"/healthset/create?id=5&dash=liquid"}>
                        <img src="/healthdashicons/nav9.jpg" width={40} height={40} />
                    </a>
                </div>


            </div>
        )
    }
}