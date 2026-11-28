# 225系 新快速 車内案内シミュレーター（試作版）

## 起動方法
1. ZIPを展開します。
2. `index.html` をダブルクリックしてChromeで開きます。
3. 「次の駅」「自動進行」などで操作できます。

## GitHub Pagesで公開
1. GitHubで新しいRepositoryを作成（例：`225-train-vision`）。
2. `index.html`、`style.css`、`app.js`、`README.md`をアップロード。
3. Repositoryの Settings → Pages を開く。
4. Build and deployment の Source を `Deploy from a branch` にする。
5. Branchを `main`、Folderを `/ (root)` にして Save。
6. 数分後に表示されるURLで公開ページを確認。

## 駅データ
画面下部の「停車駅データを編集する」から、次の形式で編集できます。

`駅名,よみ,英語,駅番号`

この試作は姫路→大阪の新快速停車駅を初期データにしています。列車・時間帯・運転区間による停車駅や表示内容の違いは、公開前に実際の運行情報で確認してください。

## 注意
これは個人制作の非公式シミュレーターです。JR西日本とは関係ありません。公式ロゴ・写真・表示素材は使用していません。実車の表示器の完全な複製ではなく、独自の画面デザインによる試作です。
