//<text style={{textAlign : "center" , fontSize : "50px"}}> ===>>> JSX
//JSX : هو امتداد يشبه اكس ام أل لبناء جمل جافاسكريبت 
//تم انشائه من خلال شركة فيسبوك واستخدامه في رياكت

import React,{Component} from 'react';

class Views extends Component{
    render(){
        return(
            //Use ==> JSX
            <view>
                <view>
                    <text style={{paddingLeft : "580px" , fontSize : "50px"}}>
                        This is My Views
                    </text>
                </view>
            </view>
        );
    }
}

export default Views;