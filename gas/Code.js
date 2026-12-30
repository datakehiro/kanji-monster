/** かんじモンスターじま : 小学1年生の漢字よみゲーム */
function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('かんじモンスターじま')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, maximum-scale=1')
    // GitHub Pages の入口ページに埋め込むために必要
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
