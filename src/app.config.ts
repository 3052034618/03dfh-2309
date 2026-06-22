export default defineAppConfig({
  pages: [
    'pages/home/index',
    'pages/calendar/index',
    'pages/record/index',
    'pages/mine/index',
    'pages/bind/index',
    'pages/preparation/index',
    'pages/checkin/index',
    'pages/photos/index',
    'pages/consultation/index',
    'pages/shop/index',
    'pages/report/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#FFFFFF',
    navigationBarTitleText: '光愈陪伴',
    navigationBarTextStyle: 'black',
    backgroundColor: '#FAF8FF'
  },
  tabBar: {
    color: '#A39EAA',
    selectedColor: '#9575CD',
    backgroundColor: '#FFFFFF',
    borderStyle: 'white',
    list: [
      {
        pagePath: 'pages/home/index',
        text: '首页'
      },
      {
        pagePath: 'pages/calendar/index',
        text: '日历'
      },
      {
        pagePath: 'pages/record/index',
        text: '记录'
      },
      {
        pagePath: 'pages/mine/index',
        text: '我的'
      }
    ]
  }
})
