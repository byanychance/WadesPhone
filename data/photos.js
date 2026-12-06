/* Photos — image paths only.
   recent: 일반 사진 (아직 받은 사진이 없어 비워 둠)
   hidden: 가려진 항목 (암호를 넣어야만 보임. 최근 항목·미리보기에는 나오지 않음)
   hiddenCode: 가려진 항목 4자리 암호 (화면에는 표시하지 않음) */
window.WP_DATA = window.WP_DATA || {};
WP_DATA.photos = {
  // date: 'YYYY-MM-DD HH:MM', file: name shown under 정보 (iPhone style; the real file on disk is the .webp in src). The album lists them oldest → newest (like iOS), whatever the order here.
  recent: [
    { src: 'assets/images/photo/1.webp', date: '2046-08-23 14:17', file: 'IMG_0127.PNG' },
    { src: 'assets/images/photo/5.webp', date: '2047-05-18 11:08', file: 'IMG_0342.PNG' },
    { src: 'assets/images/photo/2.webp', date: '2048-07-16 09:42', file: 'IMG_0871.PNG' },
    { src: 'assets/images/photo/3.webp', date: '2048-11-09 19:36', file: 'IMG_1206.PNG' },
    { src: 'assets/images/photo/4.webp', date: '2049-02-27 13:24', file: 'IMG_1593.PNG' },
  ],
  hidden: ['assets/images/photo/Secret1.webp'],
  hiddenCode: '1119', // Wade's birthday
};
