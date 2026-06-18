import React, {Component} from 'react';

class App extends React.Component{
  constructor(){
    super();
    this.state={
      num1:0,
      num2:0,
      result:0
    }
  }
  updateValue=(e)=>{
    this.setState({
      [e.target.name]:e.target.value
    });
  }
  calSum=(e)=>{
   e.preventDefault();
    this.setState({
      result:parseInt(this.state.num1)+parseInt(this.state.num2)
    });
  }

  calSub=(e)=>{
   e.preventDefault();
    this.setState({
      result:parseInt(this.state.num1)-parseInt(this.state.num2)
    });
  }

   calMul=(e)=>{
   e.preventDefault();
    this.setState({
      result:parseInt(this.state.num1)*parseInt(this.state.num2)
    });
  }

  calDiv=(e)=>{
   e.preventDefault();
    this.setState({
      result:parseInt(this.state.num1)/parseInt(this.state.num2)
    });
  }

  calRem=(e)=>{
   e.preventDefault();
    this.setState({
      result:parseInt(this.state.num1)%parseInt(this.state.num2)
    });
  }
  

  render(){

    
     
  let formStyle={
    backgroundColor:"skyblue",  
    margin:"200px",
    padding:"20px",
    borderRadius:"10px"
    
  }
  let inputStyle={
    borderRadius:"3px",
    height:"30px",
    width:"200px",
    backgroundColor:"white",
    color:"black"
  }
  let btnStyle={
    diplay:"flex",
    width:"50px",
    height:"30px",
    backgroundColor:"blue",
    borderRadius:"10px"
  }
  

    return<>
    <form  onSubmit={this.calSum} style={formStyle}>
      <h3 style={{color:"blue"}}>Calculator App</h3>
    <div >
    <input type='text' name='num1' value={this.state.num1} style={inputStyle} onChange={(e)=>this.updateValue(e)} />
    <br/>
    <br/>
    <input type='test' name='num2' value={this.state.num2} style={inputStyle} onChange={(e)=>this.updateValue(e)} />
    <br/>
    <br/>
    <input type='Button' name='btn' value='+' style={btnStyle} onClick={(e)=>this.calSum(e)}/> 
    <input type='Button' name='btn' value='-' style={btnStyle} onClick={(e)=>this.calSub(e)}/>
    <input type='Button' name='btn' value='*' style={btnStyle} onClick={(e)=>this.calMul(e)}/>
    <input type='Button' name='btn' value='/' style={btnStyle} onClick={(e)=>this.calDiv(e)}/>
    <input type='Button' name='btn' value='%' style={btnStyle} onClick={(e)=>this.calRem(e)}/>



   <h3 style={{color:"blue"}}>Result is:{this.state.result}</h3>
    </div>
    </form>
    </>
  }
}
export default App;