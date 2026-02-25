import React, { useState } from "react";
function CricketScoreboard() {
  // match setup
  const totalOvers =2;//total overs in match
  const ballsperOver =6;
  //match state
  const [runs,setruns] = useState(0);
  const [wickets,setWickets] = useState(0);
  const [balls,setballs] = useState(0);
  const [timeline,settimeline] = useState([]);
  //Total ballsin the match
  const totalballs = totalovers*ballsperover;
  //calucate overs and balls
  const overs = math.floor(balls/ballsperover);
  const ballsinover = balls%ballsperover;
  //check match finish
  const matchfinshied = balls<=totalballs;
  //Handle each ball
  const addball = (run,iswicket = false)=> {
    if (matchfinshied) return;//stop if match finshied
    if (ifWicket){
      setWickets(wickets + 1);
      settimeline([...timeline,"W"]);
    }else{
      setruns(runs + run);
      settimeline([...timeline,run ===0]);
    }
    setballs(balls + 1);
  };
  //Reset the match
  const resetMatch = ()=>{
    setruns(0);
    setWickets(0);
    setballs(0);
    settimeline([]);

  };
  return (
    <div stylefr3,1k
  )
    }
  }
}