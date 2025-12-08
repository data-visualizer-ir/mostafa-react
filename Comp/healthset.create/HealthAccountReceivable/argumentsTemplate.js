

var argumentsTemplate = {

    leftside: {
        summary: [
            {
                title: "Receivables Collection Status:",
                para: "Out of a total billed amount of 10.0 M 8.31 M (83.11%) has been received, while 1.69 M (16.89%) remains outstanding. Of this, 0.9 M (9.03%) is overdue, and 0.79 M (7.86%) is not yet due"
            },{
                title: "Critical Ageing Concerns:",
                para: "24.16% of the overdue balance (218K) is aged over 151 days, requiring urgent follow-up. The largest ageing groups after that are 0-30 days (147K) and 91-120 days (146K)"
            },
            {
                title: "Employee & Customer Risk Focus:",
                para: "35 Invoices are overdue 151 days, with Kenneth Bradley, Christopher Tucker, and Ryan Welch each handling over 0.14M in long overdue balances. Estimated cash inflows peak in Sept 2025 (159K), but drop sharply to 77K in July 2025, reflecting a potential short-term liquidity risk."
            }
        ],
        
        chart: [
            {month: "Jul 2025", value: 76885},
            {month: "Aug 2025", value: 135446},
            {month: "Sep 2025", value: 159230},
            {month: "Oct 2025", value: 156320},
            {month: "Nov 2025", value: 127267},
            {month: "Dec 2025", value: 130978}
        ]
    },

    rightside: { 

        // 
        boxes: [
            {title: "Total Billed", num: "10.00M", desc: "100% of Total Billed", img: "/healthdashicons/1007-.png"},
            {title: "Total Received", num: "8.31M", desc: "83.12% of Total Billed", img: "/healthdashicons/profitability1.png"},
            {title: "Total Balance", num: "1.69M", desc: "16.12% of Total Billed", img: "/healthdashicons/is11-.png"},
            {title: "Over Due", num: "0.90M", desc: "9.12% of Total Billed", img: "/healthdashicons/is12.jpg"},
            {title: "Not Due", num: "0.79M", desc: "7.89% of Total Billed", img: "/healthdashicons/is13.jpg"}
        ],

        // 
        "bar-1": [
            {title: "Kenneth Bradley", value: 143524, color: "#e06666"},
            {title: "Christopher Tucker", value: 137525, color: "#D3D3D3"},  
            {title: "Ryan Welch", value: 135432, color: "#D3D3D3"},   
            {title: "Andrew Bowman", value: 126310, color: "#D3D3D3"},  
            {title: "Sean Miller", value: 120710, color: "#D3D3D3"},
            {title: "Fred Robertson", value: 120439, color: "#D3D3D3"},
            {title: "Fred Robertson", value: 120439, color: "#D3D3D3"}, 
            {title: "Kevin Butler", value: 119050, color: "#b6d7a8"} 
        ] ,

        // 
        "bar-2": [
            {title: "0-30 Days", value: 146781, color: "#b6d7a8"},
            {title: "31-60 Days", value: 126485, color: "#aaa"},
            {title: "61-90 Days", value: 122883, color: "#aaa"},
            {title: "91-120 Days", value: 146458, color: "#aaa"},
            {title: "121-150 Days", value: 142213, color: "#aaa"},
            {title: "Over 151 Days", value: 218170, color: "#e06666"} 
        ],


        // 
        pivot: [
            {
                "invoice": "Inv00303",
                "days": "91-120 Days",
                "user": "Accudial Company",
                "value": 10312
            },
            {
                "invoice": "Inv00205",
                "days": "91-120 Days",
                "user": "Aldi Ltd",
                "value": 9085
            },
            {
                "invoice": "Inv00751",
                "days": "0-30 Days",
                "user": "Alembic Ltd",
                "value": 2164
            },
            {
                "invoice": "Inv00628",
                "days": "Over 151 Days",
                "user": "ALK-Abello Ltd",
                "value": 10238
            },
            {
                "invoice": "Inv01470",
                "days": "91-120 Days",
                "user": "ALK-Abello Ltd",
                "value": 9338
            },
            {
                "invoice": "Inv01894",
                "days": "0-30 Days",
                "user": "ALK-Abello Ltd",
                "value": 10066
            },
            {
                "invoice": "Inv00919",
                "days": "0-30 Days",
                "user": "Amerisourc Corp",
                "value": 4475
            },
            {
                "invoice": "Inv01923",
                "days": "31-60 Days",
                "user": "Amerisourc Corp",
                "value": 6552
            },
            {
                "invoice": "Inv00473",
                "days": "61-90 Days",
                "user": "Ascend Ltd",
                "value": 2615
            },
            {
                "invoice": "Inv00566",
                "days": "121-150 Days",
                "user": "Aveda Group",
                "value": 2638
            },
            {
                "invoice": "Inv00507",
                "days": "61-90 Days",
                "user": "Bath Group",
                "value": 2060
            },
            {
                "invoice": "Inv00860",
                "days": "31-60 Days",
                "user": "BB17 Company",
                "value": 7739
            },
            {
                "invoice": "Inv00813",
                "days": "Over 151 Days",
                "user": "Bluezoom Group",
                "value": 6943
            },
            {
                "invoice": "Inv02172",
                "days": "0-30 Days",
                "user": "Bluezoom Group",
                "value": 8036
            },
            {
                "invoice": "Inv00857",
                "days": "0-30 Days",
                "user": "Brainspher Ltd",
                "value": 10459
            },
            {
                "invoice": "Inv00285",
                "days": "0-30 Days",
                "user": "Brightdog Corp",
                "value": 7337
            },
            {
                "invoice": "Inv01105",
                "days": "61-90 Days",
                "user": "BTA Corp",
                "value": 4141
            },
            {
                "invoice": "Inv02219",
                "days": "31-60 Days",
                "user": "CARDINAL Group",
                "value": 4968
            },
            {
                "invoice": "Inv00293",
                "days": "0-30 Days",
                "user": "Centizu Company",
                "value": 10306
            },
            {
                "invoice": "Inv02755",
                "days": "61-90 Days",
                "user": "Cogidoo Company",
                "value": 5759
            },
            {
                "invoice": "Inv00904",
                "days": "91-120 Days",
                "user": "Cogilith Group",
                "value": 5137
            },
            {
                "invoice": "Inv00093",
                "days": "121-150 Days",
                "user": "Colgate-Pa Group",
                "value": 6700
            },
            {
                "invoice": "Inv00606",
                "days": "0-30 Days",
                "user": "Dazzlesphe Corp",
                "value": 3661
            },
            {
                "invoice": "Inv00901",
                "days": "Over 151 Days",
                "user": "Dazzlesphe Corp",
                "value": 1565
            },
            {
                "invoice": "Inv01150",
                "days": "31-60 Days",
                "user": "Eayo Company",
                "value": 3561
            },
            {
                "invoice": "Inv01716",
                "days": "61-90 Days",
                "user": "Eayo Company",
                "value": 6931
            },
            {
                "invoice": "Inv00837",
                "days": "121-150 Days",
                "user": "Eidel Corp",
                "value": 2219
            },
            {
                "invoice": "Inv01645",
                "days": "121-150 Days",
                "user": "Eidel Corp",
                "value": 8156
            },
            {
                "invoice": "Inv01354",
                "days": "Over 151 Days",
                "user": "EMD Group",
                "value": 9942
            },
            {
                "invoice": "Inv00649",
                "days": "Over 151 Days",
                "user": "Family Corp",
                "value": 5991
            },
            {
                "invoice": "Inv02472",
                "days": "0-30 Days",
                "user": "Family Corp",
                "value": 5680
            },
            {
                "invoice": "Inv01911",
                "days": "0-30 Days",
                "user": "Fatz Group",
                "value": 10617
            },
            {
                "invoice": "Inv00510",
                "days": "Over 151 Days",
                "user": "Feednation Corp",
                "value": 6663
            },
            {
                "invoice": "Inv01378",
                "days": "0-30 Days",
                "user": "Feednation Corp",
                "value": 5876
            },
            {
                "invoice": "Inv02223",
                "days": "Over 151 Days",
                "user": "Feednation Corp",
                "value": 10236
            },
            {
                "invoice": "Inv02181",
                "days": "121-150 Days",
                "user": "Fivechat Company",
                "value": 2933
            },
            {
                "invoice": "Inv02272",
                "days": "0-30 Days",
                "user": "Flipbug Ltd",
                "value": 5486
            },
            {
                "invoice": "Inv01592",
                "days": "0-30 Days",
                "user": "Fred's Company",
                "value": 5500
            },
            {
                "invoice": "Inv02702",
                "days": "31-60 Days",
                "user": "Gabvine Ltd",
                "value": 5129
            },
            {
                "invoice": "Inv00999",
                "days": "61-90 Days",
                "user": "Gigabox Group",
                "value": 2384
            },
            {
                "invoice": "Inv01625",
                "days": "121-150 Days",
                "user": "Gigabox Group",
                "value": 10050
            },
            {
                "invoice": "Inv00024",
                "days": "0-30 Days",
                "user": "Golden Corp",
                "value": 5233
            },
            {
                "invoice": "Inv00816",
                "days": "91-120 Days",
                "user": "Golden Corp",
                "value": 7768
            },
            {
                "invoice": "Inv00074",
                "days": "Over 151 Days",
                "user": "GOOD Ltd",
                "value": 3420
            },
            {
                "invoice": "Inv01802",
                "days": "31-60 Days",
                "user": "Holston Company",
                "value": 3942
            },
            {
                "invoice": "Inv02717",
                "days": "Over 151 Days",
                "user": "Holston Company",
                "value": 5734
            },
            {
                "invoice": "Inv00678",
                "days": "Over 151 Days",
                "user": "Janyx Group",
                "value": 7080
            },
            {
                "invoice": "Inv02698",
                "days": "31-60 Days",
                "user": "Janyx Group",
                "value": 6241
            },
            {
                "invoice": "Inv00059",
                "days": "121-150 Days",
                "user": "Jaxbean Group",
                "value": 4543
            },
            {
                "invoice": "Inv00103",
                "days": "Over 151 Days",
                "user": "Jaxbean Group",
                "value": 5358
            },
            {
                "invoice": "Inv01103",
                "days": "91-120 Days",
                "user": "Jayo Company",
                "value": 10410
            },
            {
                "invoice": "Inv01263",
                "days": "121-150 Days",
                "user": "Jayo Company",
                "value": 1933
            },
            {
                "invoice": "Inv01530",
                "days": "Over 151 Days",
                "user": "Kare Corp",
                "value": 8187
            },
            {
                "invoice": "Inv01717",
                "days": "0-30 Days",
                "user": "Kaymbo Company",
                "value": 5374
            },
            {
                "invoice": "Inv00530",
                "days": "31-60 Days",
                "user": "Liberty Group",
                "value": 5273
            },
            {
                "invoice": "Inv01047",
                "days": "0-30 Days",
                "user": "Liberty Group",
                "value": 10658
            },
            {
                "invoice": "Inv01883",
                "days": "Over 151 Days",
                "user": "Liberty Group",
                "value": 4574
            },
            {
                "invoice": "Inv01331",
                "days": "61-90 Days",
                "user": "Meejo Corp",
                "value": 10550
            },
            {
                "invoice": "Inv01100",
                "days": "31-60 Days",
                "user": "Mita Corp",
                "value": 3644
            },
            {
                "invoice": "Inv00403",
                "days": "31-60 Days",
                "user": "Muxo Group",
                "value": 2671
            },
            {
                "invoice": "Inv01620",
                "days": "61-90 Days",
                "user": "Muxo Group",
                "value": 8677
            },
            {
                "invoice": "Inv01925",
                "days": "Over 151 Days",
                "user": "Muxo Group",
                "value": 3520
            },
            {
                "invoice": "Inv02816",
                "days": "91-120 Days",
                "user": "Mydeo Ltd",
                "value": 5881
            },
            {
                "invoice": "Inv00297",
                "days": "31-60 Days",
                "user": "Mydo Corp",
                "value": 7237
            },
            {
                "invoice": "Inv01329",
                "days": "61-90 Days",
                "user": "Mydo Corp",
                "value": 4523
            },
            {
                "invoice": "Inv02549",
                "days": "91-120 Days",
                "user": "Mydo Corp",
                "value": 3890
            },
            {
                "invoice": "Inv02135",
                "days": "0-30 Days",
                "user": "Mylan Corp",
                "value": 7924
            },
            {
                "invoice": "Inv02585",
                "days": "Over 151 Days",
                "user": "Mylan Corp",
                "value": 3447
            },
            {
                "invoice": "Inv00365",
                "days": "Over 151 Days",
                "user": "NARS Group",
                "value": 7232
            },
            {
                "invoice": "Inv00712",
                "days": "Over 151 Days",
                "user": "NARS Group",
                "value": 1699
            },
            {
                "invoice": "Inv02395",
                "days": "91-120 Days",
                "user": "NARS Group",
                "value": 3120
            },
            {
                "invoice": "Inv01970",
                "days": "121-150 Days",
                "user": "Natures Group",
                "value": 8468
            },
            {
                "invoice": "Inv00268",
                "days": "31-60 Days",
                "user": "NCS Group",
                "value": 5696
            },
            {
                "invoice": "Inv00859",
                "days": "Over 151 Days",
                "user": "NCS Group",
                "value": 6908
            },
            {
                "invoice": "Inv00790",
                "days": "91-120 Days",
                "user": "Neutrogena Ltd",
                "value": 9098
            },
            {
                "invoice": "Inv00690",
                "days": "91-120 Days",
                "user": "Nexus Group",
                "value": 7356
            },
            {
                "invoice": "Inv01260",
                "days": "Over 151 Days",
                "user": "Nexus Group",
                "value": 10461
            },
            {
                "invoice": "Inv01079",
                "days": "121-150 Days",
                "user": "Nlounge Ltd",
                "value": 8503
            },
            {
                "invoice": "Inv02455",
                "days": "Over 151 Days",
                "user": "Oba Company",
                "value": 7897
            },
            {
                "invoice": "Inv00142",
                "days": "121-150 Days",
                "user": "Organon Corp",
                "value": 8916
            },
            {
                "invoice": "Inv02791",
                "days": "Over 151 Days",
                "user": "Organon Corp",
                "value": 6727
            },
            {
                "invoice": "Inv02571",
                "days": "121-150 Days",
                "user": "Ozu Ltd",
                "value": 7571
            },
            {
                "invoice": "Inv01798",
                "days": "91-120 Days",
                "user": "Pacific Ltd",
                "value": 5335
            },
            {
                "invoice": "Inv01093",
                "days": "0-30 Days",
                "user": "Pfizer Corp",
                "value": 4608
            },
            {
                "invoice": "Inv02360",
                "days": "121-150 Days",
                "user": "Pixoboo Corp",
                "value": 9598
            },
            {
                "invoice": "Inv02720",
                "days": "31-60 Days",
                "user": "Pixoboo Corp",
                "value": 8841
            },
            {
                "invoice": "Inv00427",
                "days": "61-90 Days",
                "user": "Podcat Corp",
                "value": 8703
            },
            {
                "invoice": "Inv01326",
                "days": "Over 151 Days",
                "user": "Podcat Corp",
                "value": 10454
            },
            {
                "invoice": "Inv01041",
                "days": "Over 151 Days",
                "user": "Quimm Company",
                "value": 7654
            },
            {
                "invoice": "Inv02770",
                "days": "61-90 Days",
                "user": "Quimm Company",
                "value": 3696
            },
            {
                "invoice": "Inv01652",
                "days": "121-150 Days",
                "user": "Realcube Company",
                "value": 1519
            },
            {
                "invoice": "Inv02477",
                "days": "121-150 Days",
                "user": "Realcube Company",
                "value": 7119
            },
            {
                "invoice": "Inv01673",
                "days": "91-120 Days",
                "user": "Remedy Ltd",
                "value": 3114
            },
            {
                "invoice": "Inv01957",
                "days": "61-90 Days",
                "user": "Remedy Ltd",
                "value": 9458
            },
            {
                "invoice": "Inv01634",
                "days": "91-120 Days",
                "user": "Rhynoodle Ltd",
                "value": 4605
            },
            {
                "invoice": "Inv01891",
                "days": "0-30 Days",
                "user": "Rhynoodle Ltd",
                "value": 7082
            },
            {
                "invoice": "Inv01968",
                "days": "121-150 Days",
                "user": "Roberts Company",
                "value": 9790
            },
            {
                "invoice": "Inv01683",
                "days": "91-120 Days",
                "user": "Rochester Group",
                "value": 9501
            },
            {
                "invoice": "Inv02292",
                "days": "121-150 Days",
                "user": "Rochester Group",
                "value": 8135
            },
            {
                "invoice": "Inv01864",
                "days": "31-60 Days",
                "user": "Roomm Company",
                "value": 8192
            },
            {
                "invoice": "Inv02440",
                "days": "Over 151 Days",
                "user": "Roomm Company",
                "value": 9731
            },
            {
                "invoice": "Inv01626",
                "days": "31-60 Days",
                "user": "Safecor Corp",
                "value": 5749
            },
            {
                "invoice": "Inv00088",
                "days": "91-120 Days",
                "user": "sanofi-ave Group",
                "value": 3967
            },
            {
                "invoice": "Inv00681",
                "days": "91-120 Days",
                "user": "SEINDNI Corp",
                "value": 4840
            },
            {
                "invoice": "Inv02644",
                "days": "61-90 Days",
                "user": "SHISEIDO Ltd",
                "value": 4476
            },
            {
                "invoice": "Inv01742",
                "days": "31-60 Days",
                "user": "Shuffledri Group",
                "value": 10355
            },
            {
                "invoice": "Inv01658",
                "days": "61-90 Days",
                "user": "Skiptube Ltd",
                "value": 3758
            },
            {
                "invoice": "Inv01406",
                "days": "Over 151 Days",
                "user": "Skyble Corp",
                "value": 7791
            },
            {
                "invoice": "Inv02575",
                "days": "Over 151 Days",
                "user": "Skyble Corp",
                "value": 1922
            },
            {
                "invoice": "Inv02605",
                "days": "121-150 Days",
                "user": "Skyble Corp",
                "value": 6379
            },
            {
                "invoice": "Inv00168",
                "days": "121-150 Days",
                "user": "Skyvu Group",
                "value": 1999
            },
            {
                "invoice": "Inv02214",
                "days": "91-120 Days",
                "user": "Skyvu Group",
                "value": 3555
            },
            {
                "invoice": "Inv00040",
                "days": "61-90 Days",
                "user": "Snaptags Ltd",
                "value": 8031
            },
            {
                "invoice": "Inv02287",
                "days": "61-90 Days",
                "user": "State Ltd",
                "value": 10077
            },
            {
                "invoice": "Inv00694",
                "days": "31-60 Days",
                "user": "Tagfeed Ltd",
                "value": 4303
            },
            {
                "invoice": "Inv01585",
                "days": "61-90 Days",
                "user": "Talane Group",
                "value": 8182
            },
            {
                "invoice": "Inv02450",
                "days": "121-150 Days",
                "user": "Tambee Company",
                "value": 9979
            },
            {
                "invoice": "Inv01526",
                "days": "61-90 Days",
                "user": "Tekfly Group",
                "value": 10225
            },
            {
                "invoice": "Inv00276",
                "days": "121-150 Days",
                "user": "The Ltd",
                "value": 4048
            },
            {
                "invoice": "Inv00072",
                "days": "61-90 Days",
                "user": "Topco Company",
                "value": 3490
            },
            {
                "invoice": "Inv01721",
                "days": "Over 151 Days",
                "user": "Twimbo Company",
                "value": 6338
            },
            {
                "invoice": "Inv01804",
                "days": "0-30 Days",
                "user": "Twinte Group",
                "value": 2738
            },
            {
                "invoice": "Inv00476",
                "days": "Over 151 Days",
                "user": "Twitterbri Ltd",
                "value": 2621
            },
            {
                "invoice": "Inv00900",
                "days": "Over 151 Days",
                "user": "Twitterbri Ltd",
                "value": 4283
            },
            {
                "invoice": "Inv01054",
                "days": "0-30 Days",
                "user": "Twitterbri Ltd",
                "value": 3383
            },
            {
                "invoice": "Inv02140",
                "days": "31-60 Days",
                "user": "Unit Ltd",
                "value": 9537
            },
            {
                "invoice": "Inv00039",
                "days": "Over 151 Days",
                "user": "Vimbo Company",
                "value": 2259
            },
            {
                "invoice": "Inv00366",
                "days": "31-60 Days",
                "user": "Vinte Group",
                "value": 1826
            },
            {
                "invoice": "Inv00587",
                "days": "Over 151 Days",
                "user": "Vinte Group",
                "value": 9551
            },
            {
                "invoice": "Inv01921",
                "days": "91-120 Days",
                "user": "Vitz Company",
                "value": 8124
            },
            {
                "invoice": "Inv02578",
                "days": "91-120 Days",
                "user": "Vitz Company",
                "value": 2778
            },
            {
                "invoice": "Inv01235",
                "days": "121-150 Days",
                "user": "Viva Ltd",
                "value": 7007
            },
            {
                "invoice": "Inv01823",
                "days": "31-60 Days",
                "user": "Voolith Ltd",
                "value": 8703
            },
            {
                "invoice": "Inv01069",
                "days": "91-120 Days",
                "user": "Voonyx Group",
                "value": 8153
            },
            {
                "invoice": "Inv01813",
                "days": "Over 151 Days",
                "user": "Wise Company",
                "value": 7451
            },
            {
                "invoice": "Inv01754",
                "days": "61-90 Days",
                "user": "WOCKHARDT Group",
                "value": 5147
            },
            {
                "invoice": "Inv02462",
                "days": "91-120 Days",
                "user": "WOCKHARDT Group",
                "value": 7836
            },
            {
                "invoice": "Inv00962",
                "days": "91-120 Days",
                "user": "Wordtune Company",
                "value": 3255
            },
            {
                "invoice": "Inv00500",
                "days": "31-60 Days",
                "user": "Wordware Company",
                "value": 6326
            },
            {
                "invoice": "Inv01257",
                "days": "0-30 Days",
                "user": "Wordware Company",
                "value": 6960
            },
            {
                "invoice": "Inv01189",
                "days": "Over 151 Days",
                "user": "Yodoo Ltd",
                "value": 9372
            },
            {
                "invoice": "Inv00984",
                "days": "Over 151 Days",
                "user": "Z.H.T. Group",
                "value": 3105
            },
            {
                "invoice": "Inv00193",
                "days": "0-30 Days",
                "user": "Zoonoodle Ltd",
                "value": 3158
            },
            {
                "invoice": "Inv02683",
                "days": "121-150 Days",
                "user": "Zoovu Corp",
                "value": 4010
            },
            {
                "invoice": "Inv00458",
                "days": "Over 151 Days",
                "user": "Zooxo Ltd",
                "value": 1816
            }
        ]


    }    



}


export default argumentsTemplate