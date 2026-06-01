export const storeData = {
  name: 'SANT',
  nameEn: 'SANT',
  catchcopy: '金沢の路地裏に佇むカフェ',
  description: 'ひとりでゆっくり過ごしたい時や、金沢散策の休憩にもぴったり。\nスパイスの香りを感じながら、穏やかな時間を。',
  address: '',
  addressMapQuery: 'SANT 金沢',
  googleMapsUrl: 'https://www.google.com/maps/place/SANT/@36.5571,136.6539711,17z/data=!3m1!4b1!4m6!3m5!1s0x5ff835004c0e8339:0x6c28e905f3241447!8m2!3d36.5570957!4d136.656546!16s%2Fg%2F11wwhz1610?entry=ttu&g_ep=EgoyMDI2MDUyNy4wIKXMDSoASAFQAw%3D%3D',
  googleMapsEmbed: 'https://maps.google.com/maps?q=36.5570957,136.656546&z=17&output=embed&hl=ja',
  phone: '',
  businessHours: [
    { day: '営業時間', time: '11:00 〜 17:00', lastOrder: '16:30' },
  ],
  closedDays: '',
  smoking: {
    allowed: false,
    note: '全席禁煙',
  },
  parking: {
    available: false,
    spaces: 0,
    note: '',
  },
  reservation: {
    phone: '',
    note: '',
    onlineUrl: '',
    hours: '',
  },
  payment: [] as { name: string; icon: string }[],
  sns: {
    instagram: '',
    twitter: '',
    facebook: '',
    line: '',
  },
  news: [
    {
      date: '2026.06.01',
      tag: 'お知らせ',
      title: 'ホームページをオープンしました',
    },
  ],
  menu: [
    {
      name: 'メニュー名1',
      description: 'メニューの説明文をここに入力してください。',
      category: 'カフェ',
      image: '/images/menu/menu1.jpg',
    },
    {
      name: 'メニュー名2',
      description: 'メニューの説明文をここに入力してください。',
      category: 'カフェ',
      image: '/images/menu/menu2.jpg',
    },
    {
      name: 'メニュー名3',
      description: 'メニューの説明文をここに入力してください。',
      category: 'カフェ',
      image: '/images/menu/menu3.jpg',
    },
    {
      name: 'メニュー名4',
      description: 'メニューの説明文をここに入力してください。',
      category: 'カフェ',
      image: '/images/menu/menu4.jpg',
    },
    {
      name: 'メニュー名5',
      description: 'メニューの説明文をここに入力してください。',
      category: 'カフェ',
      image: '/images/menu/menu5.jpg',
    },
  ],
  gallery: [
    { label: '店内の雰囲気', image: '/images/gallery/gallery1.jpg' },
  ],
}
