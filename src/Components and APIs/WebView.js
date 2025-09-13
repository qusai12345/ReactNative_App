import React from 'react';

//الطريقة الاولى JSX يستخدم فقط للويب

const WebView = () => {
    return(
      <iframe src="www.google.com" title='Webview' />
    );
}

export default WebView;