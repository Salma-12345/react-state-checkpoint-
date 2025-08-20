import React, { Component } from 'react'

export default class AppClass extends Component {
    constructor(props){
        super(props)
        this.state={
            name : "salma", 
            lastname:"laabed",
            show: false,
            count: 0 ,
           
        }
    }
show =()=>{
  {this.setState({show: !this.state.show})}
}
plus =()=>{
  {this.setState({count:this.state.count+1})}
}
minus=()=>{
  {this.setState({count:this.state.count-1})}
}
  render() {
   
    return (
      <div>
        {this.state.show && <p> my name is {this.state.name} and my lastname is {this.state.lastname}</p>}
        <button onClick={this.show}>click here</button>
        <button onClick={this.plus}>+</button>
        <p>{this.state.count}</p>
        <button onClick={this.minus}>-</button>
       
      </div>
    )
  }
}
