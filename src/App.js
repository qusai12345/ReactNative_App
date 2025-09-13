import React, { Component } from 'react'
import './App.css';
import Input from './components/Input';
import Images from './components/Images';
import Butons from './components/Button';
import Views from './Components and APIs/View';

//Use JSX ==>  //يكون التصميم فقط للمواقع والويبJSX ملاحظة : استخدام  
//Use React Native ==>  //اما استخدام مكتبات رياكت نيتف يكون للمواقع وتطبيقات الهواتف الذكية متعددة المنصات 
//الفرق بسيط جدا جدا جدا متشابهات

class App extends Component{
  render(){
    return (
      <div>
        <Views/>
        <Input/>
        <Images/>
        <Butons/>
      </div>
    );
  }
}

export default App;
