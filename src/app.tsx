import React, { useEffect } from 'react';
import { useDidShow, useDidHide } from '@tarojs/taro';
import { TreatmentProvider } from './store/TreatmentContext';
import './app.scss';

function App(props) {
  useEffect(() => {
    console.log('[App] 光子嫩肤陪伴 App 初始化');
  }, []);

  useDidShow(() => {
    console.log('[App] App 显示');
  });

  useDidHide(() => {
    console.log('[App] App 隐藏');
  });

  return (
    <TreatmentProvider>
      {props.children}
    </TreatmentProvider>
  );
}

export default App;
